package handlers

import (
	"net/http"
	"variedades_carolina/src/currency/services"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/errors"
	"github.com/gin-gonic/gin"
)

// @Security     BearerAuth
// @Summary      List the mobile payments.
// @Description  List the mobile payment accounts, optionally filtered by active status.
// @Tags         currency
// @Produce      json
// @Param        activo  query  bool  true  "Filtrar por estado activo"
// @Success      200  {object}  []DTOs.MobilePaymentItemDTO  "ok"
// @Failure      500  {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/mobile-payments  [GET]
func ListMobilePayments(c *gin.Context) {
	ctx := c.Request.Context()

	var data DTOs.MobilePaymentsQueryFilterDTO
	if err := c.ShouldBind(&data); err != nil{
		c.Error(&errorHttp.HttpError{Status: http.StatusBadRequest, Detail: "Los datos enviados son invalidos", Codigo: "BAD_REQUEST"})
		return
	}

	payments, err := services.ListMobilePayments(ctx, &data)

	if err != nil{
		c.Error(err)
		return
	}

	c.JSON(http.StatusOK, payments)
}

// @Security     BearerAuth
// @Summary      Create a mobile payment.
// @Description  Create a new mobile payment account.
// @Tags         currency
// @Accept       json
// @Produce      json
// @Param        data  body  	DTOs.CreateMobilePaymentDTO  true  "Datos del pago móvil"
// @Success      201  {object}  DTOs.MobileOnePaymentItemDTO  "pago móvil creado"
// @Failure      400  {object}  errorHttp.HttpError  "bad request"
// @Failure      500  {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/mobile-payments  [POST]
func CreateMobilePayment(c *gin.Context) {
	ctx := c.Request.Context()

	var data DTOs.CreateMobilePaymentDTO
	if err := c.ShouldBindJSON(&data); err != nil{
		c.Error(&errorHttp.HttpError{Status: http.StatusBadRequest, Detail: "Los datos enviados son invalidos", Codigo: "BAD_REQUEST"})
		return
	}

	payment, err := services.CreateMobilePayment(ctx, &data)

	if err != nil{
		c.Error(err)
		return
	}

	c.JSON(http.StatusCreated, payment)
}

// @Security     BearerAuth
// @Summary      Update a mobile payment.
// @Description  Update the fields or the active status of a mobile payment account.
// @Tags         currency
// @Accept       json
// @Produce      json
// @Param        id    path  int                          true  "ID visual del pago móvil"
// @Param        data  body  DTOs.UpdateMobilePaymentDTO  true  "Datos del pago móvil"
// @Success      204   "Pago móvil actualizado"
// @Failure      400   {object}  errorHttp.HttpError  "bad request"
// @Failure      404   {object}  errorHttp.HttpError  "pago móvil no encontrado"
// @Failure      500   {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/mobile-payments/{id}  [PATCH]
func UpdateMobilePayment(c *gin.Context) {
	ctx := c.Request.Context()
	id := c.Param("id")

	var data DTOs.UpdateMobilePaymentDTO
	if err := c.ShouldBindJSON(&data); err != nil{
		c.Error(&errorHttp.HttpError{Status: http.StatusBadRequest, Detail: "Los datos enviados son invalidos", Codigo: "BAD_REQUEST"})
		return
	}

	err := services.UpdateMobilePayment(ctx, id, &data)

	if err != nil{
		c.Error(err)
		return
	}

	c.Status(http.StatusNoContent)
}

// @Security     BearerAuth
// @Summary      Delete a mobile payment.
// @Description  Deactivate a mobile payment account by its visual id.
// @Tags         currency
// @Produce      json
// @Param        id   path  int  true  "ID visual del pago móvil"
// @Success      204  "Pago móvil desactivado"
// @Failure      400  {object}  errorHttp.HttpError  "bad request"
// @Failure      404  {object}  errorHttp.HttpError  "pago móvil no encontrado"
// @Failure      500  {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/mobile-payments/{id}  [DELETE]
func DeleteMobilePayment(c *gin.Context) {
	ctx := c.Request.Context()
	id := c.Param("id")

	err := services.DeleteMobilePayment(ctx, id)

	if err != nil{
		c.Error(err)
		return
	}

	c.Status(http.StatusNoContent)
}
