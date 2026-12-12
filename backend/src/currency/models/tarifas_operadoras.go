package models

import (
	"encoding/json"
	"time"
)

type TarifasOperadoras struct {
	Operadora   string          `db:"operadora" json:"operadora"`
	Tarifas     json.RawMessage `db:"tarifas" json:"tarifas"`
	UltimaActua *time.Time       `db:"ultima_actua" json:"ultima_actua"`
}
