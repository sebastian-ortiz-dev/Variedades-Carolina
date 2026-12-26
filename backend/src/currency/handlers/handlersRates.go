package handlers

import (
	"net/http"
	"time"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/services"
	"variedades_carolina/src/errors"

	"github.com/gin-gonic/gin"
)

// client http
func client() *http.Client {
	httpClient := &http.Client{
		Timeout: 10 * time.Second,
	}
	return httpClient
}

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
// @Summary      Create or update the official currency rate.
// @Description  Fetch the official USD rate and insert or update it by date, currency and source.
// @Tags         currency
// @Success      201  "Tasa creada"
// @Success      204  "Tasa actualizada"
// @Success      200  {object}  errorHttp.HttpError  "La tasa no sufrió cambios"
// @Failure      502  {object}  errorHttp.HttpError  "API de tasas no disponible"
// @Failure      500  {object}  errorHttp.HttpError  "Internal server error"
// @router       /currency/rates  [POST]
func CreateRate(c *gin.Context) {
	ctx := c.Request.Context()
	
	status, err := services.CreateRate(ctx, client())

	if err != nil{
		c.Error(err)
		return
	}

	switch status{
		case http.StatusCreated:
			c.Status(http.StatusCreated)
		case http.StatusNoContent:
			c.Status(http.StatusNoContent)
		default:
			c.JSON(http.StatusOK, errorHttp.HttpError{Detail: "La tasa no sufrió cambios.", Codigo: "NO_CHANGES"})
	}
}

// @Security     BearerAuth
// @Summary      Get the four most recent currency rates.
// @Description  Get the last four official USD rates ordered from newest to oldest.
// @Tags         currency
// @Produce      json
// @Success      200  {object}  []DTOs.RecentRateDTO  "ok"
// @Failure      500  {object}  errorHttp.HttpError   "Internal server error"
// @router       /currency/rates/recent  [GET]
func GetRecentRates(c *gin.Context) {
	ctx := c.Request.Context()

	rates, err := services.GetRecentRates(ctx)

	if err != nil {
		c.Error(err)
		return
	}

	c.JSON(http.StatusOK, rates)
}
