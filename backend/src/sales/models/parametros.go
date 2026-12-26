package models

import "time"

type Parametros struct {
	IdClave           int       `db:"id_clave" json:"-"`
	Label             string    `db:"label" json:"label"`
	Valor             float64   `db:"valor" json:"valor"`
	Descripcion       *string   `db:"descripcion" json:"descripcion"`
	UltimaActualizado time.Time `db:"ultima_actualizado" json:"ultima_actualizado"`
}
