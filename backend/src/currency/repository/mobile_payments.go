package repository

import (
	"context"
	"fmt"
	"variedades_carolina/src/config"
	"variedades_carolina/src/currency/DTOs"
	"variedades_carolina/src/currency/models"

	"github.com/google/uuid"
)

func ListMobilePayments(ctx context.Context, data *DTOs.MobilePaymentsQueryFilterDTO) (*[]models.PagoMovil, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := `
	SELECT p.id_pago_visual, u.nombre, p.telefono, p.cedula_rif, b.nombre, b.codigo_banco, t.tipo FROM currency.pago_movil p 
	INNER JOIN autenticacion.usuarios u ON p.id_user=u.id_usuario
	INNER JOIN currency.bancos b ON p.id_banco=b.id_banco
	INNER JOIN currency.tipo_pago t ON p.tipo=t.id_tipo
	WHERE p.activo = $1 ORDER BY id_pago ASC `

	rows, err := pool.Query(ctx, sql, data.Activo)

	if err != nil {
		return nil, err
	}

	var movils []models.PagoMovil
	for rows.Next() {
		var movil models.PagoMovil
		err := rows.Scan(
			&movil.IdPagoVisual,
			&movil.NombreUsuario,
			&movil.Telefono,
			&movil.CedulaRif,
			&movil.NombreBanco,
			&movil.CodigoBanco,
			&movil.Tipo,
		)
		if err != nil {
			return nil, err
		}
		movils = append(movils, movil)
	}

	if err := rows.Err(); err != nil {
		return nil, err
	}

	defer rows.Close()

	return &movils, nil
}

func ListOneMobilePayments(ctx context.Context, visual string) (*models.PagoMovil, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := `
	SELECT p.id_pago_visual, u.nombre, p.telefono, p.cedula_rif, b.nombre, b.codigo_banco, t.tipo, p.id_user, p.id_banco, p.tipo FROM currency.pago_movil p 
	INNER JOIN autenticacion.usuarios u ON p.id_user=u.id_usuario
	INNER JOIN currency.bancos b ON p.id_banco=b.id_banco
	INNER JOIN currency.tipo_pago t ON p.tipo=t.id_tipo
	WHERE p.id_pago_visual = $1 AND p.activo = true ORDER BY id_pago ASC `

	var movil models.PagoMovil
	err := pool.QueryRow(ctx, sql, visual).Scan(&movil.IdPagoVisual, &movil.NombreUsuario, &movil.Telefono, &movil.CedulaRif, &movil.NombreBanco, &movil.CodigoBanco, &movil.Tipo, &movil.IdUser, &movil.IdBanco, &movil.IdTipo)

	if err != nil {
		fmt.Println(err)
		return nil, err
	}

	return &movil, nil
}

func CreateNewMobilePayment(ctx context.Context, data *DTOs.CreateMobilePaymentDTO, user int, banco int, tipo int) (*models.PagoMovil, error) {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "INSERT INTO currency.pago_movil(id_pago_visual, id_user, telefono, id_banco, activo, cedula_rif, tipo) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id_pago_visual, telefono, cedula_rif"

	var newPago models.PagoMovil
	err := pool.QueryRow(ctx, sql, uuid.New(), user, data.Telefono, banco, true, data.CedulaRif, tipo).Scan(&newPago.IdPagoVisual, &newPago.Telefono, &newPago.CedulaRif,)

	if err != nil {
		return nil, err
	}

	return &newPago, nil
}

func UpdateMobilePayment(ctx context.Context, id_pago string, banco int, tipo int, idUser int, data *DTOs.UpdateMobilePaymentDTO) error {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "UPDATE currency.pago_movil "

	query, dataDb := BuildUpdateMovile(sql, *data.Telefono, banco, *data.CedulaRif, tipo, idUser, id_pago)
	fmt.Println(query, dataDb)

	update, err := pool.Exec(ctx, query, dataDb...)

	if err != nil {
		return err
	}

	if update.RowsAffected() == 0 {
		return fmt.Errorf("No se ha actualizado ningun recurso")
	}

	return nil
}

func DeleteMobilePayment(ctx context.Context, id string) error {
	db := config.Poolglobal
	pool := db.Getpool()
	sql := "UPDATE currency.pago_movil SET activo = false WHERE id_pago_visual = $1"

	update, err := pool.Exec(ctx, sql, id)

	if err != nil {
		return err
	}

	if update.RowsAffected() == 0 {
		return fmt.Errorf("No se ha actualizado ningun recurso")
	}

	return nil
}
