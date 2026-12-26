package routesCurrency

import (
	"github.com/gin-gonic/gin"
	"variedades_carolina/src/currency/handlers"
	_ "variedades_carolina/src/middlewares"
)

func RegisterRates(groupRates *gin.RouterGroup){
	groupRates.GET("/rates/latest", handlers.GetLatestRate)
	groupRates.GET("/rates/recent", handlers.GetRecentRates)
	groupRates.GET("/rates", handlers.GetRatesHistory)
	groupRates.POST("/rates", handlers.CreateRate)
}