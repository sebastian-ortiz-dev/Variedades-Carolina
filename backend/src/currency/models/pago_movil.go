package models

type PagoMovil struct {
	IdPagoVisual  string   `db:"id_pago_visual" json:"id_pago_visual"`
	NombreUsuario string  `db:"nombre_usuario" json:"nombre_usuario"`
	Telefono      string  `db:"telefono" json:"telefono"`
	CedulaRif     string  `db:"cedula_rif" json:"cedula_rif"`
	NombreBanco   string  `db:"nombre_banco" json:"nombre_banco"`
	CodigoBanco   *string `db:"codigo_banco" json:"codigo_banco"`
	Tipo          string  `db:"tipo_pago" json:"tipo_pago"`
	IdUser        int     `db:"id_user" json:"id_user"`
	IdBanco       int     `db:"id_banco" json:"id_banco"`
	IdTipo        int     `db:"id_tipo" json:"id_tipo"`
}
