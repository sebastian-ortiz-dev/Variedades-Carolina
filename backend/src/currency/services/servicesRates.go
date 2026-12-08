package services

import (
	"context"
	"fmt"
	"net/http"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/repository"
	"variedades_carolina/src/errors"
)

func GetLatestRate(ctx context.Context) (*DTOs.LatestRateDTO, error) {
	rate, err := repository.GetLatestRate(ctx)

	if err != nil {
		error_http := errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "Ha ocurrido un error al obtener la tasa, no existe o ocurrio un error.", Codigo: "INTERNAL_SERVER_ERROR"}
		return nil, &error_http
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
	if data.Page <= 0{
		error_http := &errorHttp.HttpError{Status: http.StatusUnprocessableEntity, Detail: "No existen los registros.", Codigo:"UNPROCESSABLE_ENTITY"}
		return nil, error_http
	}

	total, err := repository.GetRatesCount(ctx, data)

	if err != nil{
		return nil, fmt.Errorf("Error con calcular las paginas")
	}

	if total == 0{
		error_http := &errorHttp.HttpError{Status: http.StatusNotFound, Detail: "No hay registros.", Codigo:"NOT_FOUND"}
		return nil, error_http
	}

	totalPages := (total + data.Limit - 1) / data.Limit

	offset := (data.Page - 1) * data.Limit

	records, err := repository.ListRates(ctx, data, data.Page, offset)

	if err != nil{
		error_http := &errorHttp.HttpError{Status: http.StatusNotFound, Detail: "No hay registros.", Codigo:"NOT_FOUND"}
		return nil, error_http
	}

	var listRecord []DTOs.RateItemDTO
	for _, current := range *records{
		currentRecord := &DTOs.RateItemDTO{Id: current.IdTasasVisual, Moneda: current.Moneda, Fuente: current.Fuente, Promedio: current.Promedio, Fecha: current.FechaTasa, Actualizada: current.UltimaActualizacion} 
		listRecord = append(listRecord, *currentRecord)
	}

	dataPages := &DTOs.RatesPaginationMeta{TotalItems: total, TotalPages: totalPages, CurrentPage: data.Page, Limit: data.Limit, PageItemsCount: total}

	list := &DTOs.PaginatedRatesResponseDTO{Data: listRecord, Meta: *dataPages}

	return list, nil
}

func CreateRate(ctx context.Context, data *DTOs.CreateRateDTO) (*DTOs.RateItemDTO, error) {
	// TODO: implementar
	panic("not implemented")
}
