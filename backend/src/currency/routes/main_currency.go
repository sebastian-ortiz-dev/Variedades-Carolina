package routes

import (
	"fmt"

	"github.com/gin-gonic/gin"
)

// @Tag currency
func registerCurrency(currencyGroup *gin.RouterGroup){
	// Group currency
	groups := currencyGroup.Group("/currency")
	{
		fmt.Println(groups)
	}

}