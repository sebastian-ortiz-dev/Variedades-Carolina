package repository

import (
	"context"
	"errors"
	"fmt"
	"strings"
	"variedades_carolina/src/config"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/models"
	"github.com/google/uuid"
	"github.com/jackc/pgx/v5"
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

func ListRatesInfo(ctx context.Context, data *DTOs.RatesQueryFilterDTO, offset int) (*[]models.HistorialTasas, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "SELECT id_tasas_visual, fecha_tasa, promedio FROM currency.historial_tasas ORDER BY fecha_tasa DESC LIMIT 4"
	
	var records []models.HistorialTasas
	rows, err := pool.Query(ctx, sql)
	
	if err != nil{
		return nil, err
	}
	defer rows.Close()

	for rows.Next(){
		var record models.HistorialTasas
		err := rows.Scan(
			&record.IdTasasVisual,
			&record.FechaTasa,
			&record.Promedio,
		)
		if err != nil{
			return nil, fmt.Errorf("Error al obtener los registros.")
		}
		records = append(records, record)
	}

	if err := rows.Err(); err != nil{
		return nil, err
	}

	return &records, nil
}

type RateUpsertResult int

const (
	RateCreated RateUpsertResult = iota
	RateUpdated
	RateUnchanged
)

func UpsertRate(ctx context.Context, data *DTOs.RateGetDTO) (*models.HistorialTasas, RateUpsertResult, error) {
	db := config.Poolglobal
	pool := db.Getpool()

	tx, err := pool.Begin(ctx)
	if err != nil {
		return nil, 0, err
	}
	defer tx.Rollback(ctx)

	sqlSelect := `SELECT id_tasa, id_tasas_visual, moneda, promedio, fuente, fecha_tasa, ultima_actualizacion
	FROM currency.historial_tasas
	WHERE fecha_tasa = $1 AND moneda = $2 AND fuente = $3
	FOR UPDATE`

	var tasa models.HistorialTasas
	err = tx.QueryRow(ctx, sqlSelect, data.FechaActualizacion, data.Moneda, data.Fuente).Scan(
		&tasa.Id,
		&tasa.IdTasasVisual,
		&tasa.Moneda,
		&tasa.Promedio,
		&tasa.Fuente,
		&tasa.FechaTasa,
		&tasa.UltimaActualizacion,
	)

	if errors.Is(err, pgx.ErrNoRows) {
		sqlCreate := `INSERT INTO currency.historial_tasas (id_tasas_visual, moneda, promedio, fuente, fecha_tasa)
		VALUES ($1, $2, $3, $4, $5)
		RETURNING id_tasa, id_tasas_visual, moneda, promedio, fuente, fecha_tasa`

		err = tx.QueryRow(ctx, sqlCreate, uuid.New().String(), data.Moneda, data.Promedio, data.Fuente, data.FechaActualizacion).Scan(
			&tasa.Id,
			&tasa.IdTasasVisual,
			&tasa.Moneda,
			&tasa.Promedio,
			&tasa.Fuente,
			&tasa.FechaTasa,
		)

		if err != nil {
			return nil, 0, err
		}

		if err := tx.Commit(ctx); err != nil {
			return nil, 0, err
		}

		return &tasa, RateCreated, nil
	}

	if err != nil {
		return nil, 0, err
	}

	if tasa.Promedio == data.Promedio {
		if err := tx.Commit(ctx); err != nil {
			return nil, 0, err
		}

		return &tasa, RateUnchanged, nil
	}

	sqlUpdate := `UPDATE currency.historial_tasas SET promedio = $1, ultima_actualizacion = $2
	WHERE id_tasa = $3
	RETURNING id_tasa, id_tasas_visual, moneda, promedio, fuente, fecha_tasa, ultima_actualizacion`

	err = tx.QueryRow(ctx, sqlUpdate, data.Promedio, data.FechaActualizacion, tasa.Id).Scan(
		&tasa.Id,
		&tasa.IdTasasVisual,
		&tasa.Moneda,
		&tasa.Promedio,
		&tasa.Fuente,
		&tasa.FechaTasa,
		&tasa.UltimaActualizacion,
	)

	if err != nil {
		return nil, 0, err
	}

	if err := tx.Commit(ctx); err != nil {
		return nil, 0, err
	}

	return &tasa, RateUpdated, nil
}


