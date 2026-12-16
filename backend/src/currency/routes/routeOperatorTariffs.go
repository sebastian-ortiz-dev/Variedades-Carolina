package routesCurrency

import (
	"github.com/gin-gonic/gin"
	"variedades_carolina/src/currency/handlers"
	"variedades_carolina/src/middlewares"
)

func RegisterOperatorTariffs(groupOperatorTariffs *gin.RouterGroup) {
	groupOperatorTariffs.GET("/operator-tariffs", handlers.ListOperatorTariffs)
	groupOperatorTariffs.POST("/operator-tariffs", middlewares.AdminRequire(), handlers.CreateOperatorTariff)
	groupOperatorTariffs.PATCH("/operator-tariffs/:operadora", middlewares.AdminRequire(), handlers.UpdateOperatorTariff)
	groupOperatorTariffs.DELETE("/operator-tariffs/:operadora", middlewares.AdminRequire(), handlers.DeleteOperatorTariff)
}
