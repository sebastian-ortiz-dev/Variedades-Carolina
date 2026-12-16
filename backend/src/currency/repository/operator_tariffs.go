package repository

import (
	"context"
	"encoding/json"
	"fmt"
	"time"
	"variedades_carolina/src/config"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/models"
)

func ListOperatorTariffs(ctx context.Context) (*[]models.TarifasOperadoras, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "SELECT operadora, tarifas, ultima_actua FROM currency.tarifas_operadoras WHERE borrado = false ORDER BY operadora ASC"

	rows, err := pool.Query(ctx, sql)

	if err != nil {
		return nil, err
	}

	var tariffs []models.TarifasOperadoras
	for rows.Next() {
		var tariff models.TarifasOperadoras
		var rawTarifas []byte
		err := rows.Scan(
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
	sql := "INSERT INTO currency.tarifas_operadoras(operadora, tarifas) VALUES ($1, $2) returning operadora, tarifas"

	var modelTariff models.TarifasOperadoras
	err := pool.QueryRow(ctx, sql, data.Operadora, data.Tarifas).Scan(&modelTariff.Operadora, &modelTariff.Tarifas)

	if err != nil{
		return nil, err
	}

	return &modelTariff, nil
}

func DeleteOperatorTariff(ctx context.Context, operadora string) error {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "UPDATE currency.tarifas_operadoras SET borrado = true WHERE operadora = $1"

	deleted, err := pool.Exec(ctx, sql, operadora)

	if err != nil {
		return err
	}

	if deleted.RowsAffected() == 0 {
		return fmt.Errorf("No se ha eliminado ningun recurso")
	}

	return nil
}

func UpdateOperatorTariff(ctx context.Context, operadora string, data *DTOs.UpdateOperatorTariffDTO) error {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "UPDATE currency.tarifas_operadoras SET tarifas = $1, ultima_actua = $2 WHERE operadora = $3"
	actualizacion := time.Now()

	update, err := pool.Exec(ctx, sql, data.Tarifas, actualizacion, operadora)

	if err != nil{
		return err
	}

	if update.RowsAffected() == 0 {
		return fmt.Errorf("No se ha actualizado ningun recurso")
	}

	return nil
}
