package handlers

import (
	"github.com/gin-gonic/gin"
	"net/http"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/services"
	"variedades_carolina/src/errors"
	"variedades_carolina/src/helpers"
)

// @Security     BearerAuth
// @Summary      List the operator tariffs.
// @Description  List the operators and their current tariffs.
// @Tags         currency
// @Produce      json
// @Success      200  {object}  []DTOs.OperatorTariffItemDTO  "ok"
// @Failure      500  {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/operator-tariffs  [GET]
func ListOperatorTariffs(c *gin.Context) {
	ctx := c.Request.Context()

	tariffs, err := services.ListOperatorTariffs(ctx)

	if err != nil {
		c.Error(err)
		return
	}

	c.JSON(http.StatusOK, tariffs)
}

// @Security     BearerAuth
// @Summary      Create an operator tariff.
// @Description  Create a new operator with its tariffs.
// @Tags         currency
// @Accept       json
// @Produce      json
// @Param        data  body  DTOs.CreateOperatorTariffDTO  true  "Datos de la operadora"
// @Success      201  {object}  DTOs.OperatorTariffItemDTO  "operadora creada"
// @Failure      400  {object}  errorHttp.HttpError  "bad request"
// @Failure      409  {object}  errorHttp.HttpError  "operadora ya existe"
// @Failure      500  {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/operator-tariffs  [POST]
func CreateOperatorTariff(c *gin.Context) {
	ctx := c.Request.Context()

	var data DTOs.CreateOperatorTariffDTO
	if err := c.ShouldBindJSON(&data); err != nil {
		c.Error(&errorHttp.HttpError{Status: http.StatusBadRequest, Detail: "Los datos enviados son invalidos", Codigo: "BAD_REQUEST"})
		return
	}
	data.Operadora = helpers.FirtsLetterUpper(data.Operadora)

	tariff, err := services.CreateOperatorTariff(ctx, &data)

	if err != nil {
		c.Error(err)
		return
	}

	c.JSON(http.StatusCreated, tariff)
}

// @Security     BearerAuth
// @Summary      Delete an operator tariff.
// @Description  Soft delete an operator and its tariffs by its visual id.
// @Tags         currency
// @Produce      json
// @Param        id   path  string  true  "ID visual de la operadora"
// @Success      204  "Operadora eliminada"
// @Failure      400  {object}  errorHttp.HttpError  "bad request"
// @Failure      404  {object}  errorHttp.HttpError  "operadora no encontrada"
// @Failure      500  {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/operator-tariffs/{id}  [DELETE]
func DeleteOperatorTariff(c *gin.Context) {
	ctx := c.Request.Context()
	id := c.Param("id")

	if id == "" {
		c.Error(&errorHttp.HttpError{Status: http.StatusBadRequest, Detail: "Los datos enviados son invalidos", Codigo: "BAD_REQUEST"})
		return
	}

	if err := services.DeleteOperatorTariff(ctx, id); err != nil {
		c.Error(err)
		return
	}

	c.Status(http.StatusNoContent)
}

// @Security     BearerAuth
// @Summary      Update an operator tariff.
// @Description  Update the name and the tariffs of an operator by its visual id.
// @Tags         currency
// @Accept       json
// @Produce      json
// @Param        id    path  string                        true  "ID visual de la operadora"
// @Param        data  body  DTOs.UpdateOperatorTariffDTO  true  "Datos de la operadora"
// @Success      204  "Operadora actualizada"
// @Failure      400  {object}  errorHttp.HttpError  "bad request"
// @Failure      404  {object}  errorHttp.HttpError  "operadora no encontrada"
// @Failure      409  {object}  errorHttp.HttpError  "operadora ya existe"
// @Failure      500  {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/operator-tariffs/{id}  [PATCH]
func UpdateOperatorTariff(c *gin.Context) {
	ctx := c.Request.Context()
	id := c.Param("id")

	var data DTOs.UpdateOperatorTariffDTO
	if err := c.ShouldBindJSON(&data); err != nil || id == "" {
		c.Error(&errorHttp.HttpError{Status: http.StatusBadRequest, Detail: "Los datos enviados son invalidos", Codigo: "BAD_REQUEST"})
		return
	}

	if data.Operadora != nil {
		nombre := helpers.FirtsLetterUpper(*data.Operadora)
		data.Operadora = &nombre
	}

	err := services.UpdateOperatorTariff(ctx, id, &data)

	if err != nil {
		c.Error(err)
		return
	}

	c.Status(http.StatusNoContent)
}
