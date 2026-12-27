package models

type MovimientoCaja struct {
	IdMovimiento 		int    `db:"id_movimiento" json:"-"`
	IdMovimientoVisual  string `db:"id_movimiento_visual" json:"id_movimiento_visual"`
	Nombre       		string `db:"nombre" json:"nombre"`
}
