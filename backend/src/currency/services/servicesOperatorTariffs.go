package services

import (
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"time"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/repository"
	"variedades_carolina/src/errors"
)

func ListOperatorTariffs(ctx context.Context) (*[]DTOs.OperatorTariffItemDTO, error) {
	tariffs, err := repository.ListOperatorTariffs(ctx)

	if err != nil {
		return nil, &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudieron obtener las tarifas de operadoras.", Codigo: "INTERNAL_SERVER_ERROR"}
	}
	var date time.Time

	var tariffsList []DTOs.OperatorTariffItemDTO
	for _, current := range *tariffs {
		if current.UltimaActua != nil {
			date = *current.UltimaActua
		}
		tariffsList = append(tariffsList, DTOs.OperatorTariffItemDTO{
			Operadora:   current.Operadora,
			Tarifas:     current.Tarifas,
			UltimaActua: date,
		})
	}

	return &tariffsList, nil
}

func CreateOperatorTariff(ctx context.Context, data *DTOs.CreateOperatorTariffDTO) (*DTOs.OperatorTariffItemDTO, error) {
	trim := bytes.TrimSpace([]byte(data.Tarifas))

	if len(trim) == 0 || bytes.Equal(trim, []byte("null")) {
		return nil, fmt.Errorf("Datos de las tarifas corruptos.")
	}

	if !json.Valid(trim) {
		return nil, fmt.Errorf("La tarifa no es válida.")
	}

	tariff, err := repository.CreateOperatorTariff(ctx, data)

	if err != nil {
		http_error := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo crear la nueva tarifa.", Codigo: "INTERNAL_SERVER_ERROR"}
		return nil, http_error
	}

	tariffs := DTOs.OperatorTariffItemDTO{Operadora: tariff.Operadora, Tarifas: tariff.Tarifas}

	return &tariffs, nil
}

func DeleteOperatorTariff(ctx context.Context, operadora string) error {
	err := repository.DeleteOperatorTariff(ctx, operadora)

	if err != nil {
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo eliminar la operadora.", Codigo: "INTERNAL_SERVER_ERROR"}
		return error_http
	}

	return nil
}

func UpdateOperatorTariff(ctx context.Context, operadora string, data *DTOs.UpdateOperatorTariffDTO) error {
	trim := bytes.TrimSpace([]byte(data.Tarifas))

	if len(trim) == 0 || bytes.Equal(trim, []byte("null")) {
		return fmt.Errorf("Datos de las tarifas corruptos.")
	}

	if !json.Valid(trim) {
		return fmt.Errorf("La tarifa no es válida.")
	}

	err := repository.UpdateOperatorTariff(ctx, operadora, data)

	if err != nil {
		return err
	}

	return nil
}
