package handlers

import (
	"github.com/gin-gonic/gin"
	"net/http"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/services"
	"variedades_carolina/src/errors"
)

// @Security     BearerAuth
// @Summary      List the banks.
// @Description  List all active banks ordered by id.
// @Tags         currency
// @Produce      json
// @Success      200  {object}  []DTOs.BankItemDTO   "ok"
// @Failure      500  {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/banks  [GET]
func ListBanks(c *gin.Context) {
	ctx := c.Request.Context()

	banks, err := services.ListBanks(ctx)

	if err != nil {
		c.Error(err)
		return
	}

	c.JSON(http.StatusOK, banks)
}

// @Security     BearerAuth
// @Summary      Create a bank.
// @Description  Create a new bank.
// @Tags         currency
// @Accept       json
// @Produce      json
// @Param        data  body  DTOs.CreateBankDTO  true  "Datos del banco"
// @Success      201  {object}  DTOs.BankItemDTO     "banco creado"
// @Failure      400  {object}  errorHttp.HttpError  "bad request"
// @Failure      500  {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/banks  [POST]
func CreateBank(c *gin.Context) {
	ctx := c.Request.Context()

	var data DTOs.CreateBankDTO
	if err := c.ShouldBindJSON(&data); err != nil {
		c.Error(&errorHttp.HttpError{Status: http.StatusBadRequest, Detail: "Los datos enviados son invalidos", Codigo: "BAD_REQUEST"})
		return
	}

	bank, err := services.CreateBank(ctx, &data)

	if err != nil {
		c.Error(err)
		return
	}

	c.JSON(http.StatusCreated, bank)
}

// @Security     BearerAuth
// @Summary      Update a bank.
// @Description  Update the name or code of a bank.
// @Tags         currency
// @Accept       json
// @Produce      json
// @Param        id    path  string              true  "ID visual del banco"
// @Param        data  body  DTOs.UpdateBankDTO  true  "Datos del banco"
// @Success      204   "Banco actualizado"
// @Failure      400   {object}  errorHttp.HttpError  "bad request"
// @Failure      404   {object}  errorHttp.HttpError  "banco no encontrado"
// @Failure      500   {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/banks/{id}  [PATCH]
func UpdateBank(c *gin.Context) {
	ctx := c.Request.Context()
	id := c.Param("id")

	var data DTOs.UpdateBankDTO
	if err := c.ShouldBindJSON(&data); err != nil {
		c.Error(&errorHttp.HttpError{Status: http.StatusBadRequest, Detail: "Los datos enviados son invalidos", Codigo: "BAD_REQUEST"})
		return
	}

	err := services.UpdateBank(ctx, id, &data)

	if err != nil {
		c.Error(err)
		return
	}

	c.Status(http.StatusNoContent)
}

// @Security     BearerAuth
// @Summary      Delete a bank.
// @Description  Soft delete a bank by its visual id.
// @Tags         currency
// @Produce      json
// @Param        id   path  string  true  "ID visual del banco"
// @Success      204  "Banco eliminado"
// @Failure      400  {object}  errorHttp.HttpError  "bad request"
// @Failure      404  {object}  errorHttp.HttpError  "banco no encontrado"
// @Failure      500  {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/banks/{id}  [DELETE]
func DeleteBank(c *gin.Context) {
	ctx := c.Request.Context()
	id := c.Param("id")

	err := services.DeleteBank(ctx, id)

	if err != nil {
		c.Error(err)
		return
	}

	c.Status(http.StatusNoContent)
}
