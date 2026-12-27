package services

import (
	"context"
	"net/http"
	"variedades_carolina/src/errors"
	"variedades_carolina/src/sales/DTOs"
	"variedades_carolina/src/sales/repository"
)

func AllMethods(ctx context.Context) (*[]DTOs.ListPaymentMethods, error){
	methods, err := repository.ListPaymentMethods(ctx)
	
	if err != nil{
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No hay metodos de pago existentes.", Codigo:"INTERNAL_SERVER_ERROR"}
		return nil, error_http
	}

	var paymentMethods []DTOs.ListPaymentMethods
	
	for _, method := range *methods{
		current := &DTOs.ListPaymentMethods{Id: method.IdMovimientoVisual, Nombre: method.Nombre}
		paymentMethods = append(paymentMethods, *current)
	}

	return &paymentMethods, nil
}
