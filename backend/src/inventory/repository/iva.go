package repository

import (
	"context"
	"github.com/jackc/pgx/v5"
	"variedades_carolina/src/config"
	"variedades_carolina/src/inventory/models"
)

func ListIva(ctx context.Context) (*[]models.Iva, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sqlQuery := `SELECT id_vista, iva FROM inventario.alicuota ORDER BY id ASC`

	rows, err := pool.Query(ctx, sqlQuery)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var alicuotas []models.Iva
	for rows.Next() {
		var alicuota models.Iva
		if err := rows.Scan(&alicuota.IdVista, &alicuota.Valor); err != nil {
			return nil, err
		}
		alicuotas = append(alicuotas, alicuota)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	return &alicuotas, nil
}

func GetOneIva(ctx context.Context, id string) (*models.Iva, error){
	db := config.Poolglobal
	pool := db.Getpool()
	sqlQuery := `SELECT id FROM inventario.alicuota WHERE id_vista=$1`

	var iva models.Iva
	err := pool.QueryRow(ctx, sqlQuery, id).Scan(&iva.ID)

	if err != nil{
		return nil, err
	}

	return &iva, nil
}


func GetIva(ctx context.Context, id string, pool pgx.Tx) (*models.Iva, error){
	sqlQuery := `SELECT id FROM inventario.alicuota WHERE id_vista=$1`

	var iva models.Iva
	err := pool.QueryRow(ctx, sqlQuery, id).Scan(&iva.ID)

	if err != nil{
		return nil, err
	}

	return &iva, nil
}
