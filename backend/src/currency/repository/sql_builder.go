package repository

import (
	"fmt"
	"strings"
)

func BuildUpdateBank(sql string, id string, nombre string, codigo string) (sqlBuild string, dataDbNew []any) {
	amount := 1
	var values []string
	var dataDb []any

	if nombre == "" && codigo == ""{
		return "", nil
	}

	if nombre != "" {
		cadena := fmt.Sprintf("nombre = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, nombre)
		amount += 1
	}
	if codigo != "" {
		cadena := fmt.Sprintf("codigo_banco = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, codigo)
		amount += 1
	}

	cadena := fmt.Sprintf(" WHERE id_visible_banco = $%d", amount)
	dataDb = append(dataDb, id)

	build := strings.Join(values, ", ")
	queryNew := sql + " SET " + build + cadena

	return queryNew, dataDb
}