package models

type Ofertas struct {
	IdOferta        int     `db:"id_oferta" json:"-"`
	IdOfertaVisible string  `db:"id_oferta_visible" json:"id_oferta_visible"`
	IdProducto      int     `db:"id_producto" json:"id_producto"`
	Cantidad        int     `db:"cantidad" json:"cantidad"`
	PrecioOferta    float64 `db:"precio_oferta" json:"precio_oferta"`
	OfertaActiva    bool    `db:"oferta_activa" json:"oferta_activa"`
}
