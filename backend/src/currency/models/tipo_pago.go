package models

type TipoPago struct {
	Id           int64  `db:"id_tipo" json:"-"`
	IdVisualTipo string `db:"id_visual_tipo" json:"id_visual_tipo"`
	Tipo         string `db:"tipo" json:"tipo"`
}
