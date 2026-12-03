package middlewares

import (
	"net/http"
	"variedades_carolina/src/errors"
	"variedades_carolina/src/secure"
	"github.com/gin-gonic/gin"
)

func AdminRequire() gin.HandlerFunc{
	return func(c *gin.Context) {
		value, exists := c.Get("claim")
	
		if !exists {
			c.Error(&errorHttp.HttpError{Status: http.StatusUnauthorized, Detail: "No autenticado", Codigo: "UNAUTHORIZED",})
			c.Abort()
			return
		}

		claim, err :=  value.(*secure.ClaimsUser)

		if !err {
			c.Error(&errorHttp.HttpError{Status: http.StatusBadRequest, Detail: "Los datos estan corrompidos", Codigo: "BAD_REQUEST"})
			c.Abort()
			return
		}

		if claim.Rol != "Administrador"{
			c.Error(&errorHttp.HttpError{Status: http.StatusForbidden, Detail: "Acción no permitida No tienes autorización. Comunícate con tu supervisor si requieres este permiso.", Codigo: "FORBIDDEN"})
			c.Abort()
			return
		}

		c.Next()
	}

}