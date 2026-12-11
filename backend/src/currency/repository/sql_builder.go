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

func BuildUpdateMovile(sql string, telefono string, idBanco int, cedulaRif string, tipo int, idUser int, id_pago string) (string, []any){
	amount := 1
	var values []string
	var dataDb []any

	if idUser > 0{
		cadena := fmt.Sprintf("id_user = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, idUser)
		amount += 1
	}
	if telefono != ""{
		cadena := fmt.Sprintf("telefono = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, telefono)
		amount += 1
	}
	if idBanco > 0{
		cadena := fmt.Sprintf("id_banco = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, idBanco)
		amount += 1
	}
	if cedulaRif != ""{
		cadena := fmt.Sprintf("cedula_rif = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, cedulaRif)
		amount += 1
	}
	if tipo > 0{
		cadena := fmt.Sprintf("tipo = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, tipo)
		amount += 1
	}

	cadena := fmt.Sprintf(" WHERE id_pago_visual = $%d", amount)
	dataDb = append(dataDb, id_pago)

	build := strings.Join(values, ", ")
	queryNew := sql + " SET " + build + cadena

	return queryNew, dataDb
}