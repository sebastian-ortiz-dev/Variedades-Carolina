package DTOs

import (
	"time"
)

type RatesQueryFilterDTO struct {
	Page     	 int    `form:"page" binding:"required,min=1"`
	Limit    	 int    `form:"limit" binding:"required,min=1,max=100"`
	FromDate     string `form:"from" binding:"required"`
	ToDate       string `form:"to" binding:"required"`
	Q 			 string `form:"q"`
}

type LatestRateDTO struct {
	Id          string    `json:"id"`
	Moneda      string    `json:"moneda"`
	Fuente      string    `json:"fuente"`
	Promedio    float64   `json:"promedio"`
	Fecha       time.Time `json:"fecha"`
	Actualizada time.Time `json:"actualizada"`
}

type RateItemDTO struct {
	Id          string    `json:"id"`
	Moneda      string    `json:"moneda"`
	Fuente      string    `json:"fuente"`
	Promedio    float64   `json:"promedio"`
	Fecha       time.Time `json:"fecha"`
	Actualizada time.Time `json:"actualizada"`
}

type RateGetStatusDTO struct {
	Estado      string    		 `json:"estado"`
	Aleatorio	int64			 `json:"aleatorio"`
}

type RateGetDTO struct {
	Moneda      string    		 `json:"moneda"`
	Fuente      string    		 `json:"fuente"`
	Promedio    float64   		 `json:"promedio"`
	Nombre		string			 `json:"nombre"`
	Venta		*float64		 `json:"venta"`
	Compra  	*float64		 `json:"compra"`
	FechaActualizacion time.Time `json:"fechaActualizacion"`
}

type RatesPaginationMeta struct {
	TotalItems     int `json:"total_items"`
	TotalPages     int `json:"total_pages"`
	CurrentPage    int `json:"current_page"`
	Limit          int `json:"limit"`
	PageItemsCount int `json:"page_items_count"`
}

type PaginatedRatesResponseDTO struct {
	Data []RateItemDTO       `json:"data"`
	Meta RatesPaginationMeta `json:"meta"`
}

type RecentRateDTO struct {
	Id       string    `json:"id"`
	Fecha    time.Time `json:"fecha"`
	Promedio float64   `json:"promedio"`
}
