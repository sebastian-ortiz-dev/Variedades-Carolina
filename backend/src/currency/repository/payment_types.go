package repository

import (
	"context"
	"variedades_carolina/src/config"
	"variedades_carolina/src/currency/models"
)

func ListPaymentTypes(ctx context.Context) (*[]models.TipoPago, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "SELECT id_visual_tipo, tipo FROM currency.tipo_pago ORDER BY id_tipo ASC"

	rows, err := pool.Query(ctx, sql)

	if err != nil {
		return nil, err
	}

	var paymentTypes []models.TipoPago
	for rows.Next() {
		var paymentType models.TipoPago
		err := rows.Scan(
			&paymentType.IdVisualTipo,
			&paymentType.Tipo,
		)
		if err != nil {
			return nil, err
		}
		paymentTypes = append(paymentTypes, paymentType)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	defer rows.Close()

	return &paymentTypes, nil
}

func GetUniquePaymentType(ctx context.Context, id string) (*models.TipoPago, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "SELECT id_tipo FROM currency.tipo_pago WHERE id_visual_tipo = $1"

	var paymentType models.TipoPago
	err := pool.QueryRow(ctx, sql, id).Scan(&paymentType.Id)

	if err != nil {
		return nil, err
	}

	return &paymentType, nil
}
