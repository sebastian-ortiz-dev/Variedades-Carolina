package routesCurrency

import (
	"github.com/gin-gonic/gin"
	"variedades_carolina/src/currency/handlers"
)

func RegisterPaymentTypes(groupPaymentTypes *gin.RouterGroup) {
	groupPaymentTypes.GET("/payment-types", handlers.ListPaymentTypes)
}
