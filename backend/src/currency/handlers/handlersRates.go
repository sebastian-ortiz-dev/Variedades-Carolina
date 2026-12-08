package handlers

import (
	"net/http"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/services"
	"variedades_carolina/src/errors"
	"github.com/gin-gonic/gin"
)

// @Security     BearerAuth
// @Summary      Get the latest currency rates.
// @Description  Get the latest USD and EUR rates with the previous values and their variation.
// @Tags         currency
// @Produce      json
// @Success      200  {object}  DTOs.LatestRateDTO   "ok"
// @Failure      404  {object}  errorHttp.HttpError  "No hay tasas registradas"
// @Failure      500  {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/rates/latest  [GET]
func GetLatestRate(c *gin.Context) {
	ctx := c.Request.Context()

	rate, err := services.GetLatestRate(ctx)

	if err != nil{
		c.Error(err)
		return
	}

	c.JSON(http.StatusOK, rate)
}

// @Security     BearerAuth
// @Summary      Get the currency rate history.
// @Description  Get a paginated list of currency rates filtered by date range.
// @Tags         currency
// @Produce      json
// @Param        data  query  	 DTOs.RatesQueryFilterDTO  		 true  	 "Datos del listado"
// @Success      200   {object}  DTOs.PaginatedRatesResponseDTO  "ok"
// @Failure      400   {object}  errorHttp.HttpError  			 "bad request"
// @Failure      500   {object}  errorHttp.HttpError  			 "Internal server error"
// @router       /currency/rates  [GET]
func GetRatesHistory(c *gin.Context) {
	ctx := c.Request.Context()

	var data DTOs.RatesQueryFilterDTO
	if err := c.ShouldBindQuery(&data); err != nil{
		c.Error(&errorHttp.HttpError{Status: http.StatusBadRequest, Detail: "Los datos enviados son invalidos", Codigo: "BAD_REQUEST"})
		return
	}

	records, err := services.GetRatesHistory(ctx, &data)

	if err != nil{
		c.Error(err)
		return
	}

	c.JSON(http.StatusOK, records)
}

// @Security     BearerAuth
// @Summary      Create or update a currency rate.
// @Description  Insert a rate for a date or update it when the date already exists.
// @Tags         currency
// @Accept       json
// @Produce      json
// @Param        data  body  DTOs.CreateRateDTO  true  "Datos de la tasa"
// @Success      200   {object}  DTOs.RateItemDTO  	  "tasa actualizada"
// @Success      201   {object}  DTOs.RateItemDTO  	  "tasa creada"
// @Failure      400   {object}  errorHttp.HttpError  "bad request"
// @Failure      422   {object}  errorHttp.HttpError  "Unprocessable Content"
// @Failure      500   {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/rates  [POST]
func CreateRate(c *gin.Context) {
	// TODO: implementar
	panic("not implemented")
}
