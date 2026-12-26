package models

import "time"

type HistorialVentas struct {
	IdVenta        int       `db:"id_venta" json:"-"`
	IdVentaVisual  string    `db:"id_venta_visual" json:"id_venta_visual"`
	IdVentaCodigo  string    `db:"id_venta_codigo" json:"id_venta_codigo"`
	DiaFecha       time.Time `db:"dia_fecha" json:"dia_fecha"`
	IdMetodo       int       `db:"id_metodo" json:"id_metodo"`
	IdPagoDetalles int       `db:"id_pago_detalles" json:"id_pago_detalles"`
	Total          float64   `db:"total" json:"total"`
}
