package routesSales

import (
	"github.com/gin-gonic/gin"
)

// @Tag 	sales
func Registersales(salesGroup *gin.RouterGroup){
	// Group sales
	groups := salesGroup.Group("/sales")
	{
		RegisterPaymentMethods(groups)
	}
}
