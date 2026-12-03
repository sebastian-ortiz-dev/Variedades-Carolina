package routes

import(
	"github.com/gin-gonic/gin"
	"variedades_carolina/src/inventory/handlers"
	"variedades_carolina/src/middlewares"
)

func RegisterMeasurementUnits(measurementGroups *gin.RouterGroup){
	measurementGroups.GET("/measurement-units", handlers.ListMeasurementunits)
	measurementGroups.POST("/measurement-units", middlewares.AdminRequire(), handlers.CreateMeasurementunits)
	measurementGroups.PATCH("/measurement-units/:id", middlewares.AdminRequire(), handlers.UpdateMeasurementunit)
	measurementGroups.DELETE("/measurement-units/:id", middlewares.AdminRequire(), handlers.DeleteMeasurementunit)
}