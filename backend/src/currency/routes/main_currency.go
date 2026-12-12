package routesCurrency

import (
	"github.com/gin-gonic/gin"
)

// @Tag currency
func RegisterCurrency(currencyGroup *gin.RouterGroup) {
	// Group currency
	groups := currencyGroup.Group("/currency")
	{
		RegisterRates(groups)
		RegisterBanks(groups)
		RegisterMobilePayments(groups)
		RegisterPaymentTypes(groups)
		RegisterOperatorTariffs(groups)
	}

}
