package repository

import (
	"context"
	"variedades_carolina/src/config"
	"variedades_carolina/src/sales/models"
)

func ListPaymentMethods(ctx context.Context) (*[]models.MovimientoCaja, error){
	db := config.Poolglobal
	pool := db.Getpool()
	sql_query := `SELECT id_movimiento_visual, nombre FROM ventas.movimiento_caja ORDER BY id_movimiento ASC`

	rows, err := pool.Query(ctx, sql_query)

	if err != nil{
		return nil, err
	}
	
	var methods []models.MovimientoCaja
	for rows.Next(){
		var method models.MovimientoCaja
		err := rows.Scan(
			&method.IdMovimientoVisual,
			&method.Nombre,
		)
		if err != nil{
			return nil, err
		}
		methods = append(methods, method)
	}

	if err := rows.Err(); err != nil{
		return nil, err
	}

	defer rows.Close()
	
	return &methods, nil
}