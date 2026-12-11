package services

import (
	"context"
	"net/http"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/repository"
	auth "variedades_carolina/src/auth/repository"
	"variedades_carolina/src/errors"
)

func ListMobilePayments(ctx context.Context, data *DTOs.MobilePaymentsQueryFilterDTO) (*[]DTOs.MobilePaymentItemDTO, error) {
	mobiles, err := repository.ListMobilePayments(ctx, data)

	if err != nil {
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo obtener la lista de pago moviles.", Codigo: "INTERNAL_SERVER_ERROR"}
		return nil, error_http
	}

	var pagosLista []DTOs.MobilePaymentItemDTO
	for _, current := range *mobiles {
		pagosLista = append(pagosLista, DTOs.MobilePaymentItemDTO{
			Id:            current.IdPagoVisual,
			NombreUsuario: current.NombreUsuario,
			Telefono:      current.Telefono,
			CedulaRif:     current.CedulaRif,
			NombreBanco:   current.NombreBanco,
			CodigoBanco:   current.CodigoBanco,
			Tipo:          current.Tipo,
		})
	}

	return &pagosLista, nil
}

func CreateMobilePayment(ctx context.Context, data *DTOs.CreateMobilePaymentDTO) (*DTOs.MobileOnePaymentItemDTO, error) {
	idUser, err := auth.GetOne(ctx, *data.IdUser)

	if err != nil{
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo obtener el usuario.", Codigo: "INTERNAL_SERVER_ERROR"}
		return nil, error_http
	}

	banco, err := repository.GetUniqueBank(ctx, data.IdBanco)

	if err != nil{
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo obtener el banco.", Codigo: "INTERNAL_SERVER_ERROR"}
		return nil, error_http
	}

	tipo, err := repository.GetUniquePaymentType(ctx, data.Tipo)

	if err != nil{
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo obtener el banco.", Codigo: "INTERNAL_SERVER_ERROR"}
		return nil, error_http
	}

	pago, err := repository.CreateNewMobilePayment(ctx, data, *idUser, banco.Id, int(tipo.Id))

	if err != nil{
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo crear el pago movile.", Codigo: "INTERNAL_SERVER_ERROR"}
		return nil, error_http
	}

	payment := DTOs.MobileOnePaymentItemDTO{Id: pago.IdPagoVisual, CedulaRif: pago.CedulaRif, Telefono: pago.Telefono}

	return &payment, nil
}

func UpdateMobilePayment(ctx context.Context, id string, data *DTOs.UpdateMobilePaymentDTO) error {
	var idUser int
	var banco int
	var tipo int

	if data.IdUser != nil{
		idUserGet, err := auth.GetOne(ctx, *data.IdUser)

		if err != nil{
			error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo obtener el usuario.", Codigo: "INTERNAL_SERVER_ERROR"}
			return error_http
		}
		idUser = *idUserGet
	}

	if data.IdBanco != nil{
		bancoGet, err := repository.GetUniqueBank(ctx, *data.IdBanco)

		if err != nil{
			error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo obtener el banco.", Codigo: "INTERNAL_SERVER_ERROR"}
			return error_http
		}
		banco = bancoGet.Id
	}

	if data.Tipo != nil{
		tipoGet, err := repository.GetUniquePaymentType(ctx, *data.Tipo)

		if err != nil{
			error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo obtener el banco.", Codigo: "INTERNAL_SERVER_ERROR"}
			return error_http
		}
		tipo = int(tipoGet.Id)
	}

	err := repository.UpdateMobilePayment(ctx, id, banco, tipo, idUser, data)

	if err != nil{
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo actualizar el pago movile.", Codigo: "INTERNAL_SERVER_ERROR"}
		return error_http
	}

	return nil
}

func DeleteMobilePayment(ctx context.Context, id string) error {
	err := repository.DeleteMobilePayment(ctx, id)

	if err != nil{
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo actualizar el pago movile.", Codigo: "INTERNAL_SERVER_ERROR"}
		return  error_http
	}

	return nil
}
