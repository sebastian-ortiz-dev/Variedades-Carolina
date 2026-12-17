package repository

import (
	"context"
	"encoding/json"
	"fmt"
	"time"
	"variedades_carolina/src/config"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/models"

	"github.com/google/uuid"
)

func ListOperatorTariffs(ctx context.Context) (*[]models.TarifasOperadoras, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "SELECT id_visual, operadora, tarifas, ultima_actua FROM currency.tarifas_operadoras WHERE borrado = false ORDER BY operadora ASC"

	rows, err := pool.Query(ctx, sql)

	if err != nil {
		return nil, err
	}

	var tariffs []models.TarifasOperadoras
	for rows.Next() {
		var tariff models.TarifasOperadoras
		var rawTarifas []byte
		err := rows.Scan(
			&tariff.IdVisual,
			&tariff.Operadora,
			&rawTarifas,
			&tariff.UltimaActua,
		)
		if err != nil {
			return nil, err
		}
		tariff.Tarifas = json.RawMessage(rawTarifas)
		tariffs = append(tariffs, tariff)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	defer rows.Close()

	return &tariffs, nil
}

func CreateOperatorTariff(ctx context.Context, data *DTOs.CreateOperatorTariffDTO) (*models.TarifasOperadoras, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "INSERT INTO currency.tarifas_operadoras(id_visual, operadora, tarifas, borrado) VALUES ($1, $2, $3, $4, false) returning id_visual, operadora, tarifas, ultima_actua"

	var modelTariff models.TarifasOperadoras
	err := pool.QueryRow(ctx, sql, uuid.New(), data.Operadora, data.Tarifas).Scan(&modelTariff.IdVisual, &modelTariff.Operadora, &modelTariff.Tarifas, &modelTariff.UltimaActua)

	if err != nil {
		return nil, err
	}

	return &modelTariff, nil
}

func DeleteOperatorTariff(ctx context.Context, id string) error {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "UPDATE currency.tarifas_operadoras SET borrado = true WHERE id_visual = $1 AND borrado = false"

	deleted, err := pool.Exec(ctx, sql, id)

	if err != nil {
		return err
	}

	if deleted.RowsAffected() == 0 {
		return fmt.Errorf("No se ha eliminado ningun recurso")
	}

	return nil
}

func UpdateOperatorTariff(ctx context.Context, id string, data *DTOs.UpdateOperatorTariffDTO) error {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "UPDATE currency.tarifas_operadoras SET operadora = $1, tarifas = $2, ultima_actua = $3 WHERE id_visual = $4 AND borrado = false"
	actualizacion := time.Now()

	update, err := pool.Exec(ctx, sql, data.Operadora, data.Tarifas, actualizacion, id)

	if err != nil {
		return err
	}

	if update.RowsAffected() == 0 {
		return fmt.Errorf("No se ha actualizado ningun recurso")
	}

	return nil
}
