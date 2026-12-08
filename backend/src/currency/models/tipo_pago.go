package models

type TipoPago struct {
	Id   int64  `db:"id_tipo" json:"-"`
	Tipo string `db:"tipo" json:"tipo"`
}
