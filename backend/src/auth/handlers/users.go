package handlers

import (
	"net/http"
	"variedades_carolina/src/auth/services"
	"github.com/gin-gonic/gin"
	_ "variedades_carolina/src/auth/DTOs"
	_ "variedades_carolina/src/errors"
)

// @Security     BearerAuth
// @Summary      List the users.
// @Description  List all active users ordered by id.
// @Tags         auth
// @Produce      json
// @Success      200  {object}  []DTOs.ListUserItem  "ok"
// @Failure      500  {object}  errorHttp.HttpError  "Internal server error"
// @router       /auth/users  [GET]
func ListUsers(c *gin.Context) {
	ctx := c.Request.Context()

	users, err := services.ListUsers(ctx)

	if err != nil {
		c.Error(err)
		return
	}

	c.JSON(http.StatusOK, users)
}
