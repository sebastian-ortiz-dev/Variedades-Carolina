package models

import (
	"encoding/json"
	"time"
)

type HistorialCierre struct {
	IdCierre       int             `db:"id_cierre" json:"-"`
	IdCierreVisual string          `db:"id_cierre_visual" json:"id_cierre_visual"`
	IdCierreCodigo string          `db:"id_cierre_codigo" json:"id_cierre_codigo"`
	Total          float64         `db:"total" json:"total"`
	BalanceDia     json.RawMessage `db:"balance_dia" json:"balance_dia"`
	FechaCierre    time.Time       `db:"fecha_cierre" json:"fecha_cierre"`
}
