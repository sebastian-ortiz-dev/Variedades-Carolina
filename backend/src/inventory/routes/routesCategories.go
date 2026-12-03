package routes

import (
	"github.com/gin-gonic/gin"
	"variedades_carolina/src/inventory/handlers"
	"variedades_carolina/src/middlewares"
)

func RegisterCategories(categoriesGroups *gin.RouterGroup){
	categoriesGroups.GET("/categories", handlers.ListCategories)
	categoriesGroups.GET("/categories-count", handlers.ListCategoriesCount)
	categoriesGroups.POST("/categories", middlewares.AdminRequire(), handlers.CreateCategorie)
	categoriesGroups.PATCH("/categories/:id", middlewares.AdminRequire(), handlers.UpdateCategories)
	categoriesGroups.DELETE("/categories/:id", middlewares.AdminRequire(), handlers.DeleteCategories)
}