package DTOs

import "time"

type RatesQueryFilterDTO struct {
	Page     	 int    `form:"page" binding:"required,min=1"`
	Limit    	 int    `form:"limit" binding:"required,min=1,max=100"`
	FromDate     string `form:"from" binding:"required"`
	ToDate       string `form:"to" binding:"required"`
	Q 			 string `form:"q"`
	Moneda   	 string `form:"moneda"`
}

type CreateRateDTO struct {
	Fecha    string  `json:"fecha" binding:"required"`
	Moneda   string  `json:"moneda" binding:"required"`
	Fuente   string  `json:"fuente"`
	Promedio float64 `json:"promedio" binding:"required"`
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
