package handlers

import (
	"github.com/gin-gonic/gin"
	"net/http"
	"variedades_carolina/src/currency/services"
	_ "variedades_carolina/src/currency/DTOs"
	_ "variedades_carolina/src/errors"
)

// @Security     BearerAuth
// @Summary      List the payment types.
// @Description  List the payment types ordered by id.
// @Tags         currency
// @Produce      json
// @Success      200  {object}  []DTOs.PaymentTypeItemDTO  "ok"
// @Failure      500  {object}  errorHttp.HttpError  	   "Internal server error"
// @router       /currency/payment-types  [GET]
func ListPaymentTypes(c *gin.Context) {
	ctx := c.Request.Context()

	paymentTypes, err := services.ListPaymentTypes(ctx)

	if err != nil {
		c.Error(err)
		return
	}

	c.JSON(http.StatusOK, paymentTypes)
}
