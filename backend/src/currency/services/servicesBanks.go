package services

import (
	"context"
	"errors"
	"fmt"
	"net/http"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/repository"
	"variedades_carolina/src/errors"
    "github.com/jackc/pgx/v5/pgconn"
)

func ListBanks(ctx context.Context) (*[]DTOs.BankItemDTO, error) {
	banks, err := repository.ListBanks(ctx)

	if err != nil {
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudieron obtener los bancos.", Codigo: "INTERNAL_SERVER_ERROR"}
		return nil, error_http
	}

	var banksList []DTOs.BankItemDTO
	for _, current := range *banks {
		banksList = append(banksList, DTOs.BankItemDTO{Id: current.IdVisibleBanco, Nombre: current.Nombre, CodigoBanco: current.CodigoBanco})
	}

	return &banksList, nil
}

func CreateBank(ctx context.Context, data *DTOs.CreateBankDTO) (*DTOs.BankItemDTO, error) {
	bankCreated, err := repository.CreateNewBank(ctx, data)
	var pgError *pgconn.PgError
	
	if errors.As(err, &pgError) && pgError.Code == "23505"{
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "Ya existe el banco.", Codigo: "INTERNAL_SERVER_ERROR"}
		return nil, error_http
	} else if err != nil {
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo crear el banco.", Codigo: "INTERNAL_SERVER_ERROR"}
		return nil, error_http
	}

	bank := DTOs.BankItemDTO{Id: bankCreated.IdVisibleBanco, Nombre: bankCreated.Nombre, CodigoBanco: bankCreated.CodigoBanco}

	return &bank, nil
}

func UpdateBank(ctx context.Context, id string, data *DTOs.UpdateBankDTO) error {
	fmt.Println(data)
	err := repository.UpdateBank(ctx, id, data)

	if err != nil {
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo actualizar el banco.", Codigo: "INTERNAL_SERVER_ERROR"}
		return error_http
	}

	return nil
}

func DeleteBank(ctx context.Context, id string) error {
	err := repository.DeleteBank(ctx, id)

	if err != nil {
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudo eliminar el banco.", Codigo: "INTERNAL_SERVER_ERROR"}
		return error_http
	}

	return nil
}
