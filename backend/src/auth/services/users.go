package services

import (
	"context"
	"net/http"
	"variedades_carolina/src/auth/DTOs"
	"variedades_carolina/src/auth/repository"
	"variedades_carolina/src/errors"
)

func ListUsers(ctx context.Context) (*[]DTOs.ListUserItem, error) {
	users, err := repository.GetListUser(ctx, "")

	if err != nil {
		error_http := &errorHttp.HttpError{Status: http.StatusInternalServerError, Detail: "No se pudieron obtener los usuarios.", Codigo: "INTERNAL_SERVER_ERROR"}
		return nil, error_http
	}

	var usersList []DTOs.ListUserItem
	for _, current := range *users {
		user := DTOs.ListUserItem{Id: current.IDUsuarioVisual, Nombre: current.Nombre,	Correo: current.Correo}
		usersList = append(usersList, user)
	}

	return &usersList, nil
}
