package services

import (
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/repository"
	"variedades_carolina/src/errors"
	"github.com/jackc/pgx/v5"
)

func GetLatestRate(ctx context.Context) (*DTOs.LatestRateDTO, error) {
	rate, err := repository.GetLatestRate(ctx, "USD")

	if errors.Is(err, pgx.ErrNoRows) {
		return nil, &errorHttp.HttpError{Status: http.StatusNotFound, Detail: "No hay una tasa oficial registrada.", Codigo: "NOT_FOUND"}
	}

	if err != nil {
		return nil, &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo obtener la tasa oficial.", Codigo: "INTERNAL_SERVER_ERROR"}
	}

	latestRate := &DTOs.LatestRateDTO{
		Id:          rate.IdTasasVisual,
		Moneda:      rate.Moneda,
		Fuente:      rate.Fuente,
		Promedio:    rate.Promedio,
		Fecha:       rate.FechaTasa,
		Actualizada: rate.UltimaActualizacion,
	}

	return latestRate, nil
}

func GetRatesHistory(ctx context.Context, data *DTOs.RatesQueryFilterDTO) (*DTOs.PaginatedRatesResponseDTO, error) {
	if data.Page <= 0 || data.Limit <= 0 {
		return nil, &errorHttp.HttpError{Status: http.StatusUnprocessableEntity, Detail: "La paginación solicitada no es válida.", Codigo: "UNPROCESSABLE_ENTITY"}
	}

	total, err := repository.GetRatesCount(ctx, data)
	if err != nil {
		return nil, &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo calcular el total de tasas.", Codigo: "INTERNAL_SERVER_ERROR"}
	}

	if total == 0 {
		return nil, &errorHttp.HttpError{Status: http.StatusNotFound, Detail: "No hay registros.", Codigo: "NOT_FOUND"}
	}

	totalPages := (total + data.Limit - 1) / data.Limit
	offset := (data.Page - 1) * data.Limit

	records, err := repository.ListRates(ctx, data, offset)
	if err != nil {
		return nil, &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo obtener el historial de tasas.", Codigo: "INTERNAL_SERVER_ERROR"}
	}

	var listRecord []DTOs.RateItemDTO
	for _, current := range *records {
		currentRecord := &DTOs.RateItemDTO{Id: current.IdTasasVisual, Moneda: current.Moneda, Fuente: current.Fuente, Promedio: current.Promedio, Fecha: current.FechaTasa, Actualizada: current.UltimaActualizacion}
		listRecord = append(listRecord, *currentRecord)
	}

	dataPages := &DTOs.RatesPaginationMeta{TotalItems: total, TotalPages: totalPages, CurrentPage: data.Page, Limit: data.Limit, PageItemsCount: len(listRecord)}

	list := &DTOs.PaginatedRatesResponseDTO{Data: listRecord, Meta: *dataPages}

	return list, nil
}

func GetRecentRates(ctx context.Context) (*[]DTOs.RecentRateDTO, error) {
	records, err := repository.ListRatesInfo(ctx, nil, 0)

	if err != nil {
		return nil, &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudieron obtener las últimas tasas.", Codigo: "INTERNAL_SERVER_ERROR"}
	}

	recentRates := []DTOs.RecentRateDTO{}
	for _, current := range *records {
		currentRate := DTOs.RecentRateDTO{Id: current.IdTasasVisual, Fecha: current.FechaTasa, Promedio: current.Promedio}
		recentRates = append(recentRates, currentRate)
	}

	return &recentRates, nil
}

func CreateRate(ctx context.Context, httpClient *http.Client) (int, error) {
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, "https://ve.dolarapi.com/v1/estado", nil)
	if err != nil {
		return 0, &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo preparar la consulta a la API de tasas.", Codigo: "INTERNAL_SERVER_ERROR"}
	}

	resp, err := httpClient.Do(req)
	if err != nil {
		return 0, &errorHttp.HttpError{Status: http.StatusBadGateway, Detail: "No se pudo consultar la API de tasas.", Codigo: "BAD_GATEWAY"}
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return 0, &errorHttp.HttpError{Status: http.StatusBadGateway, Detail: "La API de tasas no está disponible.", Codigo: "BAD_GATEWAY"}
	}

	var estado DTOs.RateGetStatusDTO
	if err := json.NewDecoder(resp.Body).Decode(&estado); err != nil {
		return 0, &errorHttp.HttpError{Status: http.StatusBadGateway, Detail: "La respuesta de la API de tasas no es válida.", Codigo: "BAD_GATEWAY"}
	}

	if estado.Estado != "Disponible" {
		return 0, &errorHttp.HttpError{Status: http.StatusBadGateway, Detail: "La API de tasas no está disponible.", Codigo: "BAD_GATEWAY"}
	}

	req, err = http.NewRequestWithContext(ctx, http.MethodGet, "https://ve.dolarapi.com/v1/dolares/oficial", nil)
	if err != nil {
		return 0, &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo preparar la consulta a la API de tasas.", Codigo: "INTERNAL_SERVER_ERROR"}
	}

	resp, err = httpClient.Do(req)
	if err != nil {
		return 0, &errorHttp.HttpError{Status: http.StatusBadGateway, Detail: "No se pudo consultar la API de tasas.", Codigo: "BAD_GATEWAY"}
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return 0, &errorHttp.HttpError{Status: http.StatusBadGateway, Detail: "La API de tasas no devolvió la tasa oficial.", Codigo: "BAD_GATEWAY"}
	}

	var rate DTOs.RateGetDTO
	if err := json.NewDecoder(resp.Body).Decode(&rate); err != nil {
		return 0, &errorHttp.HttpError{Status: http.StatusBadGateway, Detail: "La respuesta de la API de tasas no es válida.", Codigo: "BAD_GATEWAY"}
	}

	_, result, err := repository.UpsertRate(ctx, &rate)
	if err != nil {
		return 0, &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo guardar la tasa oficial.", Codigo: "INTERNAL_SERVER_ERROR"}
	}

	switch result {
	case repository.RateCreated:
		return http.StatusCreated, nil
	case repository.RateUpdated:
		return http.StatusNoContent, nil
	default:
		return http.StatusOK, nil
	}
}
