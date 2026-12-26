package routes

import(
	"github.com/gin-gonic/gin"
	"variedades_carolina/src/inventory/handlers"
	"variedades_carolina/src/middlewares"
)

func RegisterProducts(productsGroups *gin.RouterGroup){
	productsGroups.GET("/products", handlers.ListInventory)
	productsGroups.GET("/products/:id", handlers.GetOneProduct)
	productsGroups.GET("/products/alerts", handlers.GetProductAlert)
	productsGroups.GET("/products/low-stock", handlers.GetLowStockProducts)
	productsGroups.GET("/products/search", handlers.SearchProductsByQ)
	productsGroups.PATCH("/products/:id", middlewares.AdminRequire(), handlers.UpdateProduct)
	productsGroups.DELETE("/products/:id", middlewares.AdminRequire(), handlers.DeleteProduct)
}