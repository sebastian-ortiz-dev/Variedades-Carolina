package repository

import (
	"context"
	"fmt"
	"strings"
	"variedades_carolina/src/config"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/models"
)

func GetLatestRate(ctx context.Context, moneda string) (*models.HistorialTasas, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "SELECT id_tasas_visual, fecha_tasa, moneda, promedio, fuente, ultima_actualizacion FROM currency.historial_tasas WHERE moneda = $1 ORDER BY fecha_tasa DESC, id_tasa DESC LIMIT 1"

	var rate models.HistorialTasas
	err := pool.QueryRow(ctx, sql, moneda).Scan(&rate.IdTasasVisual, &rate.FechaTasa, &rate.Moneda, &rate.Promedio, &rate.Fuente, &rate.UltimaActualizacion)

	if err != nil {
		return nil, err
	}

	return &rate, nil
}

func GetRatesCount(ctx context.Context, data *DTOs.RatesQueryFilterDTO) (int, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "SELECT COUNT(id_tasas_visual) ultima_actualizacion FROM currency.historial_tasas WHERE "
	amount := 1
	var queries []string
	var dataDb  []any

	queries = append(queries, fmt.Sprintf("fecha_tasa BETWEEN $%d AND $%d ", amount, amount + 1))
	dataDb = append(dataDb, data.FromDate)
	dataDb = append(dataDb, data.ToDate)
	amount += 2

	if data.Moneda != ""{
		queries = append(queries, fmt.Sprintf("moneda = $%d", amount))
		dataDb = append(dataDb, data.Moneda)
		amount += 1
	}

	if data.Q != ""{
		q := data.Q + "%"
		queries = append(queries, fmt.Sprintf("(id_tasas_visual ILIKE $%d)", amount))
		dataDb = append(dataDb, q)
		amount += 1
	}

	build := strings.Join(queries, " AND ")
	query := sql + build

	var count int
	err := pool.QueryRow(ctx, query, dataDb...).Scan(&count)

	if err != nil{
		return 0, err
	}

	return count, nil
}

func ListRates(ctx context.Context, data *DTOs.RatesQueryFilterDTO, offset int) (*[]models.HistorialTasas, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "SELECT id_tasas_visual, fecha_tasa, moneda, promedio, fuente, ultima_actualizacion FROM currency.historial_tasas WHERE "
	amount := 1
	var queries []string
	var dataDb  []any

	queries = append(queries, fmt.Sprintf("fecha_tasa BETWEEN $%d AND $%d ", amount, amount + 1))
	dataDb = append(dataDb, data.FromDate)
	dataDb = append(dataDb, data.ToDate)
	amount += 2

	if data.Moneda != ""{
		queries = append(queries, fmt.Sprintf("moneda = $%d", amount))
		dataDb = append(dataDb, data.Moneda)
		amount += 1
	}

	if data.Q != ""{
		q := data.Q + "%"
		queries = append(queries, fmt.Sprintf("(id_tasas_visual ILIKE $%d)", amount))
		dataDb = append(dataDb, q)
		amount += 1
	}

	build := strings.Join(queries, " AND ")
	off := fmt.Sprintf(" ORDER BY id_tasa DESC limit $%d OFFSET $%d", amount, amount + 1)
	dataDb = append(dataDb, data.Limit)
	dataDb = append(dataDb, offset)
	query := sql + build + off

	var records []models.HistorialTasas
	rows, err := pool.Query(ctx, query, dataDb...)
	
	if err != nil{
		return nil, err
	}

	for rows.Next(){
		var record models.HistorialTasas
		err := rows.Scan(
			&record.IdTasasVisual,
			&record.FechaTasa,
			&record.Moneda,
			&record.Promedio,
			&record.Fuente,
			&record.UltimaActualizacion,
		)
		if err != nil{
			return nil, fmt.Errorf("Error al obtener los registros.")
		}
		records = append(records, record)
	}

	if err := rows.Err(); err != nil{
		return nil, err
	}

	defer rows.Close()

	return &records, nil
}

func UpsertRate(ctx context.Context, data *DTOs.CreateRateDTO) (*models.HistorialTasas, error) {
	// TODO: implementar
	panic("not implemented")
}
