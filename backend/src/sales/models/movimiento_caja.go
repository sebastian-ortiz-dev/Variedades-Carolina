package models

type MovimientoCaja struct {
	IdMovimiento int    `db:"id_movimiento" json:"-"`
	Nombre       string `db:"nombre" json:"nombre"`
}
