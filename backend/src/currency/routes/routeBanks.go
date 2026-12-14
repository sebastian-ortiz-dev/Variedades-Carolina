package routesCurrency

import (
	"github.com/gin-gonic/gin"
	"variedades_carolina/src/currency/handlers"
	"variedades_carolina/src/middlewares"
)

func RegisterBanks(groupBank *gin.RouterGroup) {
	groupBank.GET("/banks", handlers.ListBanks)
	groupBank.POST("/banks", middlewares.AdminRequire(), handlers.CreateBank)
	groupBank.PATCH("/banks/:id", middlewares.AdminRequire(), handlers.UpdateBank)
	groupBank.DELETE("/banks/:id", middlewares.AdminRequire(), handlers.DeleteBank)
}
