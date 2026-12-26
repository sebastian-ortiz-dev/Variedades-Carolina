package models

import "encoding/json"

type PagoDetalles struct {
	IdPagoDetal int             `db:"id_pago_detal" json:"-"`
	IdVenta     int             `db:"id_venta" json:"id_venta"`
	Detalles    json.RawMessage `db:"detalles" json:"detalles"`
	Monto       float64         `db:"monto" json:"monto"`
}
