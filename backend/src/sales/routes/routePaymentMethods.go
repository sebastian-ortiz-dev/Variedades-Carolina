package routesSales

import (
	"github.com/gin-gonic/gin"
	"variedades_carolina/src/sales/handlers"
)

func RegisterPaymentMethods(groupPaymentMethods *gin.RouterGroup) {
	groupPaymentMethods.GET("/payment-methods", handlers.ListPaymentMethods)
}