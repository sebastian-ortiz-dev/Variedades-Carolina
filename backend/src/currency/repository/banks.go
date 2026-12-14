package repository

import (
	"context"
	"fmt"
	"variedades_carolina/src/config"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/models"

	"github.com/google/uuid"
)

func ListBanks(ctx context.Context) (*[]models.Bancos, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "SELECT id_visible_banco, nombre, codigo_banco FROM currency.bancos WHERE borrado=false ORDER BY id_banco ASC"

	rows, err := pool.Query(ctx, sql)

	if err != nil {
		return nil, err
	}

	var banks []models.Bancos
	for rows.Next() {
		var bank models.Bancos
		err := rows.Scan(
			&bank.IdVisibleBanco,
			&bank.Nombre,
			&bank.CodigoBanco,
		)
		if err != nil {
			return nil, err
		}
		banks = append(banks, bank)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	defer rows.Close()

	return &banks, nil
}

func CreateNewBank(ctx context.Context, data *DTOs.CreateBankDTO) (*models.Bancos, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "INSERT INTO currency.bancos(id_visible_banco, nombre, codigo_banco, borrado) VALUES ($1, $2, $3, false) returning id_visible_banco, nombre, codigo_banco, borrado"

	var bank models.Bancos
	err := pool.QueryRow(ctx, sql, uuid.New(), data.Nombre, data.CodigoBanco).Scan(&bank.IdVisibleBanco, &bank.Nombre, &bank.CodigoBanco, &bank.Borrado)

	if err != nil {
		return nil, err
	}

	return &bank, nil
}

func UpdateBank(ctx context.Context, id string, data *DTOs.UpdateBankDTO) error {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "UPDATE currency.bancos "

	query, dataDb := BuildUpdateBank(sql, id, *data.Nombre, *data.CodigoBanco)

	if dataDb == nil {
		return fmt.Errorf("No hay nada que actualizar.")
	}

	update, err := pool.Exec(ctx, query, dataDb...)

	if err != nil {
		return err
	}

	if update.RowsAffected() == 0 {
		return fmt.Errorf("Ningun recurso fue actualizado.")
	}

	return nil
}

func DeleteBank(ctx context.Context, id string) error {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "UPDATE currency.bancos SET borrado = true WHERE id_visible_banco = $1"

	update, err := pool.Exec(ctx, sql, id)

	if err != nil {
		return err
	}

	if update.RowsAffected() == 0 {
		return fmt.Errorf("No se ha actualizado ningun recurso")
	}

	return nil
}

func GetUniqueBank(ctx context.Context, id string) (*models.Bancos, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "SELECT id_banco FROM currency.bancos WHERE id_visible_banco = $1 AND borrado=false"

	var bank models.Bancos
	err := pool.QueryRow(ctx, sql, id).Scan(&bank.Id)

	if err != nil {
		return nil, err
	}

	return &bank, nil
}
