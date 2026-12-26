package models

type OfertasVendidas struct {
	IdVentaOferta  int     `db:"id_venta_oferta" json:"-"`
	IdVenta        int     `db:"id_venta" json:"id_venta"`
	IdOferta       int     `db:"id_oferta" json:"id_oferta"`
	Cantidad       int     `db:"cantidad" json:"cantidad"`
	PrecioUnitario float64 `db:"precio_unitario" json:"precio_unitario"`
}
