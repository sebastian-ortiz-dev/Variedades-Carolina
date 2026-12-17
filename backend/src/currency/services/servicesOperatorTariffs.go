package services

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"net/http"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/repository"
	"variedades_carolina/src/errors"
	"github.com/jackc/pgx/v5/pgconn"
)

func ListOperatorTariffs(ctx context.Context) (*[]DTOs.OperatorTariffItemDTO, error) {
	tariffs, err := repository.ListOperatorTariffs(ctx)

	if err != nil {
		return nil, &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudieron obtener las tarifas de operadoras.", Codigo: "INTERNAL_SERVER_ERROR"}
	}

	var tariffsList []DTOs.OperatorTariffItemDTO
	for _, current := range *tariffs {
		tariffsList = append(tariffsList, DTOs.OperatorTariffItemDTO{
			Id:          current.IdVisual,
			Operadora:   current.Operadora,
			Tarifas:     current.Tarifas,
			UltimaActua: current.UltimaActua,
		})
	}

	return &tariffsList, nil
}

func CreateOperatorTariff(ctx context.Context, data *DTOs.CreateOperatorTariffDTO) (*DTOs.OperatorTariffItemDTO, error) {
	trim := bytes.TrimSpace([]byte(data.Tarifas))

	if len(trim) == 0 || bytes.Equal(trim, []byte("null")) {
		return nil, &errorHttp.HttpError{Status: http.StatusBadRequest, Detail: "Datos de las tarifas corruptos.", Codigo: "BAD_REQUEST"}
	}

	if !json.Valid(trim) {
		return nil, &errorHttp.HttpError{Status: http.StatusBadRequest, Detail: "La tarifa no es valida.", Codigo: "BAD_REQUEST"}
	}

	tariff, err := repository.CreateOperatorTariff(ctx, data)

	var pgError *pgconn.PgError
	if errors.As(err, &pgError) && pgError.Code == "23505" {
		return nil, &errorHttp.HttpError{Status: http.StatusConflict, Detail: "Ya existe una operadora con ese nombre.", Codigo: "CONFLICT"}
	} else if err != nil {
		return nil, &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo crear la nueva tarifa.", Codigo: "INTERNAL_SERVER_ERROR"}
	}

	tariffs := DTOs.OperatorTariffItemDTO{Id: tariff.IdVisual, Operadora: tariff.Operadora, Tarifas: tariff.Tarifas, UltimaActua: tariff.UltimaActua}

	return &tariffs, nil
}

func DeleteOperatorTariff(ctx context.Context, id string) error {
	err := repository.DeleteOperatorTariff(ctx, id)

	if err != nil {
		return &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo eliminar la operadora.", Codigo: "INTERNAL_SERVER_ERROR"}
	}

	return nil
}

func UpdateOperatorTariff(ctx context.Context, id string, data *DTOs.UpdateOperatorTariffDTO) error {
	trim := bytes.TrimSpace([]byte(data.Tarifas))

	if len(trim) == 0 || bytes.Equal(trim, []byte("null")) {
		return &errorHttp.HttpError{Status: http.StatusBadRequest, Detail: "Datos de las tarifas corruptos.", Codigo: "BAD_REQUEST"}
	}

	if !json.Valid(trim) {
		return &errorHttp.HttpError{Status: http.StatusBadRequest, Detail: "La tarifa no es valida.", Codigo: "BAD_REQUEST"}
	}

	err := repository.UpdateOperatorTariff(ctx, id, data)

	var pgError *pgconn.PgError
	if errors.As(err, &pgError) && pgError.Code == "23505" {
		return &errorHttp.HttpError{Status: http.StatusConflict, Detail: "Ya existe una operadora con ese nombre.", Codigo: "CONFLICT"}
	} else if err != nil {
		return &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo actualizar la operadora.", Codigo: "INTERNAL_SERVER_ERROR"}
	}

	return nil
}
