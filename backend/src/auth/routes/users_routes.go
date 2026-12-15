package routesLogin

import (
	"github.com/gin-gonic/gin"
	"variedades_carolina/src/auth/handlers"
)

func RegisterUsers(usergroup *gin.RouterGroup) {
	usergroup.GET("/auth/users", handlers.ListUsers)
}
