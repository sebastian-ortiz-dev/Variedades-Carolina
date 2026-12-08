package models

import (
	"encoding/json"
	"time"
)

type HistorialTasas struct {
	Id                  int             `db:"id_tasa" json:"-"`
	IdTasasVisual       string          `db:"id_tasas_visual" json:"id_tasas_visual"`
	IdTasasCodigo       string          `db:"id_tasas_codigo" json:"id_tasas_codigo"`
	FechaTasa           time.Time       `db:"fecha_tasa" json:"fecha_tasa"`
	ValoresCurrency     json.RawMessage `db:"valores_currency" json:"valores_currency"`
	UltimaActualizacion time.Time       `db:"ultima_actualizacion" json:"ultima_actualizacion"`
}
