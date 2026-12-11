package services

import (
	"context"
	"net/http"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/repository"
	"variedades_carolina/src/errors"
)

func ListPaymentTypes(ctx context.Context) (*[]DTOs.PaymentTypeItemDTO, error) {
	paymentTypes, err := repository.ListPaymentTypes(ctx)

	if err != nil {
		return nil, &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudieron obtener los tipos de pago.", Codigo: "INTERNAL_SERVER_ERROR"}
	}

	var paymentTypesList []DTOs.PaymentTypeItemDTO
	for _, current := range *paymentTypes {
		paymentTypesList = append(paymentTypesList, DTOs.PaymentTypeItemDTO{Id: current.IdVisualTipo, Nombre: current.Tipo})
	}

	return &paymentTypesList, nil
}
