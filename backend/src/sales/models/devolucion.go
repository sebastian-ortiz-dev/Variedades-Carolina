package models

type Devolucion struct {
	IdVentaProducto  int     `db:"id_venta_producto" json:"-"`
	IdVentaHistorial int     `db:"id_venta_historial" json:"id_venta_historial"`
	IdProducto       int     `db:"id_producto" json:"id_producto"`
	Cantidad         int     `db:"cantidad" json:"cantidad"`
	Detalles         *string `db:"detalles" json:"detalles"`
	Motivo           int     `db:"motivo" json:"motivo"`
}
