package routesCurrency

import (
	"github.com/gin-gonic/gin"
	"variedades_carolina/src/currency/handlers"
	"variedades_carolina/src/middlewares"
)

func RegisterMobilePayments(groupMobilePayments *gin.RouterGroup) {
	groupMobilePayments.GET("/mobile-payments", handlers.ListMobilePayments)
	groupMobilePayments.POST("/mobile-payments", middlewares.AdminRequire(), handlers.CreateMobilePayment)
	groupMobilePayments.PATCH("/mobile-payments/:id", middlewares.AdminRequire(), handlers.UpdateMobilePayment)
	groupMobilePayments.DELETE("/mobile-payments/:id", middlewares.AdminRequire(), handlers.DeleteMobilePayment)
}
