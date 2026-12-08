package models

import "time"

type HistorialTasas struct {
	Id                  int       `db:"id_tasa" json:"-"`
	IdTasasVisual       string    `db:"id_tasas_visual" json:"id_tasas_visual"`
	FechaTasa           time.Time `db:"fecha_tasa" json:"fecha_tasa"`
	UltimaActualizacion time.Time `db:"ultima_actualizacion" json:"ultima_actualizacion"`
	Moneda              string    `db:"moneda" json:"moneda"`
	Promedio            float64   `db:"promedio" json:"promedio"`
	Fuente              string    `db:"fuente" json:"fuente"`
}
