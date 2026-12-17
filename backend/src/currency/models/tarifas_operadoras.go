package models

import (
	"encoding/json"
	"time"
)

type TarifasOperadoras struct {
	Id          int             `db:"id" json:"-"`
	IdVisual    string          `db:"id_visual" json:"id"`
	Operadora   string          `db:"operadora" json:"operadora"`
	Tarifas     json.RawMessage `db:"tarifas" json:"tarifas"`
	UltimaActua *time.Time      `db:"ultima_actua" json:"ultima_actua"`
	Borrado     bool            `db:"borrado" json:"borrado"`
}
