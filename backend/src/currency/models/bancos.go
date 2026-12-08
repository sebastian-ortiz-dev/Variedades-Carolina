package models

type Bancos struct {
	Id             int     `db:"id_banco" json:"-"`
	Nombre         string  `db:"nombre" json:"nombre"`
	CodigoBanco    *string `db:"codigo_banco" json:"codigo_banco"`
	Borrado        bool    `db:"borrado" json:"borrado"`
	IdVisibleBanco string  `db:"id_visible_banco" json:"id_visible_banco"`
}
