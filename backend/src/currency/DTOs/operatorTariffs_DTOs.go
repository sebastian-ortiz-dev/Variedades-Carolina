package DTOs

import (
	"encoding/json"
	"time"
)

type OperatorTariffItemDTO struct {
	Id          string          `json:"id"`
	Operadora   string          `json:"operadora"`
	Tarifas     json.RawMessage `json:"tarifas"`
	UltimaActua *time.Time      `json:"ultima_actua"`
}

type CreateOperatorTariffDTO struct {
	Operadora string          `json:"operadora" binding:"required"`
	Tarifas   json.RawMessage `json:"tarifas" binding:"required"`
}

type UpdateOperatorTariffDTO struct {
	Operadora *string         `json:"operadora"`
	Tarifas   json.RawMessage `json:"tarifas" binding:"required"`
}
