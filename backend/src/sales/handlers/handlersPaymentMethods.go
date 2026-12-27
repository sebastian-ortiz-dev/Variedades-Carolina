package handlers

import (
	"net/http"
	_ "variedades_carolina/src/errors"
	_ "variedades_carolina/src/sales/DTOs"
	"variedades_carolina/src/sales/services"
	"github.com/gin-gonic/gin"
)

// @Security     BearerAuth
// @Summary      List the payment methods.
// @Description  List the payment methods ordered by id.
// @Tags         sales
// @Produce      json
// @Success      200  {object}  []DTOs.ListPaymentMethods  "ok"
// @Failure      500  {object}  errorHttp.HttpError        "Internal server error"
// @router       /sales/payment-methods  [GET]
func ListPaymentMethods(c *gin.Context) {
	ctx := c.Request.Context()

	methods, err := services.AllMethods(ctx)

	if err != nil {
		c.Error(err)
		return
	}

	c.JSON(http.StatusOK, methods)
}
