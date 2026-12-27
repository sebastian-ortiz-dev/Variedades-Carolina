package main

import (
	"log"
	"os"
	"path/filepath"
	"variedades_carolina/src/auth/routes"
	"variedades_carolina/src/config"
	"variedades_carolina/src/cron"
	"variedades_carolina/src/currency/routes"
	"variedades_carolina/src/inventory/routes"
	"variedades_carolina/src/sales/routes"
	"variedades_carolina/src/middlewares"
	"github.com/joho/godotenv"
)

// @title           API de Variedades Carolina
// @version         1.0
// @description     Servicio backend de autenticación y gestión.
// @termsOfService  http://swagger.io/terms/

// @Basepath /api/v1

// @contact.name API Support
// @contact.url http://www.swagger.io/support
// @contact.email support@swagger.io

// @license.name  Apache 2.0
// @license.url   http://www.apache.org/licenses/LICENSE-2.0.html

// @securityDefinitions.apikey BearerAuth
// @in header
// @name Authorization
// @description Escribe 'Bearer ' seguido de tu token JWT Ejemplo: "Bearer tokenJWT"

func backendRoot() string {
	for _, dir := range []string{".", ".."} {
		if _, err := os.Stat(filepath.Join(dir, "go.mod")); err == nil {
			return dir
		}
	}
	return "."
}

func main() {
	// Run from the backend root so .env and uploads resolve the same way
	// whether the binary is started from backend/ or backend/src/.
	if err := os.Chdir(backendRoot()); err != nil {
		panic("Error al ubicar el directorio del backend")
	}

	// bring the gin engine and configuration
	r := config.Config_gin()

	if err := godotenv.Load(".env"); err != nil {
		panic("Error al cargar los archivos")
	}

	// Start the db connection pool
	config.Database_init()

	VL := r.Group("/api/v1")
	routesLogin.RegisterLogin(VL)

	// routes group
	v1 := r.Group("/api/v1")
	v1.Use(middlewares.Validatejwt())
	{
		// routes of inventory module
		routes.Registerinventory(v1)
		
		// routes of currency module
		routesCurrency.RegisterCurrency(v1)

		// routes of sales module
		routesSales.Registersales(v1)

		// routes of auth module
		routesLogin.RegisterMe(v1)
		routesLogin.RegisterUsers(v1)
	}

	cron, err := cron.JobRate()
	if err != nil{
		log.Fatalf("Error iniciando el cron %v", err)
	}

	// expose static files
	r.Static("/uploads", "./uploads")

	// run application
	r.Run(":8082")
	defer cron.Shutdown()
	defer config.Poolglobal.Getpool().Close()
}
