package models

type MotivosDevolucion struct {
	IdMotivo int    `db:"id_motivo" json:"-"`
	Motivo   string `db:"motivo" json:"motivo"`
}
