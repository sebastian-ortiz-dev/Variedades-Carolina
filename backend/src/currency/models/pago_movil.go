package models

type PagoMovil struct {
	Id           int    `db:"id_pago" json:"-"`
	IdPagoVisual int    `db:"id_pago_visual" json:"id_pago_visual"`
	IdUser       *int   `db:"id_user" json:"id_user"`
	Telefono     string `db:"telefono" json:"telefono"`
	IdBanco      int    `db:"id_banco" json:"id_banco"`
	Activo       bool   `db:"activo" json:"activo"`
	CedulaRif    string `db:"cedula_rif" json:"cedula_rif"`
	Tipo         int64  `db:"tipo" json:"tipo"`
}
