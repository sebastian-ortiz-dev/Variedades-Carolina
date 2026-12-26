package models

type Avances struct {
	IdVentaAvance     int     `db:"id_venta_avance" json:"-"`
	IdVentaHistorial  int     `db:"id_venta_historial" json:"id_venta_historial"`
	CantidadGanancia  float64 `db:"cantidad_ganancia" json:"cantidad_ganancia"`
	PorcentajeCobrado float64 `db:"porcentaje_cobrado" json:"porcentaje_cobrado"`
}
