package routesCurrency

import (
	"variedades_carolina/src/currency/handlers"
	"variedades_carolina/src/middlewares"
	"github.com/gin-gonic/gin"
)

func RegisterBanks(groupBank *gin.RouterGroup){
	groupBank.GET("/banks", handlers.ListBanks)
	groupBank.POST("/banks", middlewares.AdminRequire(), handlers.CreateBank)
	groupBank.PATCH("/banks/:id", middlewares.AdminRequire(), handlers.UpdateBank)
}