package repository

import (
	"fmt"
	"strings"
	"variedades_carolina/src/inventory/DTOs"
	"variedades_carolina/src/inventory/models"
)

func BuildCatalogQuery(query string, queryHas string, categoria string, LowStock bool, cursor int, limit string, q string) (sqlBuild string, sqlRow string, sqlData []any, rowData []any) {
	amount := 1
	amountH := 1
	var filtros []string
	var dataDb []any
	var filtrosHas []string
	var dataHas []any

	if cursor != 0 {
		parameter := fmt.Sprintf("p.id_product > $%d", amount)
		filtros = append(filtros, parameter)
		dataDb = append(dataDb, cursor)
		amount += 1
	}
	if LowStock == true {
		parameter := "p.cantidad < p.cantidad_minima"
		filtros = append(filtros, parameter)
		filtrosHas = append(filtrosHas, parameter)
	}
	if categoria != "" {
		parameter := fmt.Sprintf("c.id_categoria_visual = $%d", amount)
		filtros = append(filtros, parameter)
		filtrosHas = append(filtrosHas, parameter)
		dataDb = append(dataDb, categoria)
		dataHas = append(dataHas, categoria)
		amount += 1
		amountH += 1
	}
	if q != "" {
		parameter := fmt.Sprintf("p.id_product_visual ILIKE $%d OR p.nombre ILIKE $%d OR p.product_codigo_barra ILIKE $%d", amount, amount, amount)
		filtros = append(filtros, parameter)
		filtrosHas = append(filtrosHas, parameter)
		dataDb = append(dataDb, q)
		dataHas = append(dataHas, q)
		amount += 1
		amountH += 1
	}
	parameter := "p.borrado = false"
	filtros = append(filtros, parameter)
	filtrosHas = append(filtrosHas, parameter)

	build := strings.Join(filtros, " AND ")
	buildH := strings.Join(filtrosHas, " AND ")
	part := fmt.Sprintf(" ORDER BY p.id_product LIMIT $%d", amount)
	dataDb = append(dataDb, limit)
	partHas := " ORDER BY p.id_product DESC LIMIT 1"
	queryNew := query + build + part
	has := queryHas + buildH + partHas

	return queryNew, has, dataDb, dataHas
}

func BuildUpdate(sql string, id string, data *DTOs.UpdateProduct, id_categoria int, id_medida int, id_iva int, imagen string, dataModel *models.InventoryUpdate) (sqlBuild string, dataDbNew []any) {
	amount := 1
	var values []string
	var dataDb []any

	if dataModel.Descripcion == nil{
		dataModel.Descripcion = new(string)
	}

	if data.CodeBearer != nil && *data.CodeBearer != dataModel.CodeBearer {
		cadena := fmt.Sprintf("product_codigo_barra = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, *data.CodeBearer)
		amount += 1
	}
	if data.Nombre != nil && *data.Nombre != dataModel.Nombre {
		cadena := fmt.Sprintf("nombre = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, *data.Nombre)
		amount += 1
	}
	if imagen != "" {
		cadena := fmt.Sprintf("imagen = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, imagen)
		amount += 1
	}
	if data.Precio_Com != nil && *data.Precio_Com != dataModel.Precio_Com {
		cadena := fmt.Sprintf("precio_compra = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, *data.Precio_Com)
		amount += 1
	}
	if data.Porcentaje_Gan != nil && *data.Porcentaje_Gan != dataModel.Porcentaje_Gan {
		cadena := fmt.Sprintf("porcentaje_ganancia = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, *data.Porcentaje_Gan)
		amount += 1
	}
	if data.Descripcion != nil && *data.Descripcion != *dataModel.Descripcion {
		cadena := fmt.Sprintf("descripcion = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, *data.Descripcion)
		amount += 1
	}
	if id_categoria != 0 && id_categoria != dataModel.CategoriaID {
		cadena := fmt.Sprintf("id_categoria = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, id_categoria)
		amount += 1
	}
	if id_medida != 0 && id_medida != dataModel.MedidaID {
		cadena := fmt.Sprintf("id_medida = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, id_medida)
		amount += 1
	}
	if id_iva != 0 && id_iva != dataModel.IvaID {
		cadena := fmt.Sprintf("iva = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, id_iva)
		amount += 1
	}
	if data.CantidadMinima != nil && *data.CantidadMinima != dataModel.CantidadMinima {
		cadena := fmt.Sprintf("cantidad_minima = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, *data.CantidadMinima)
		amount += 1
	}

	if len(values) == 0{
		return "", nil
	}
	cadena := fmt.Sprintf(" WHERE id_product_visual=$%d", amount)
	dataDb = append(dataDb, id)
	build := strings.Join(values, ", ")
	queryNew := sql + build + cadena

	return queryNew, dataDb
}

func BuildUpdateMedida(sql string, id string, nombre string, abreviatura string, codigo_estandar string) (sqlBuild string, dataDbNew []any) {
	amount := 1
	var values []string
	var dataDb []any

	if nombre != "" {
		cadena := fmt.Sprintf("nombre = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, nombre)
		amount += 1
	}
	if abreviatura != "" {
		cadena := fmt.Sprintf("abreviatura = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, abreviatura)
		amount += 1
	}
	if codigo_estandar != "" {
		cadena := fmt.Sprintf("codigo_estandar = $%d", amount)
		values = append(values, cadena)
		dataDb = append(dataDb, codigo_estandar)
		amount += 1
	}

	cadena := fmt.Sprintf(" WHERE id_medida_visual = $%d", amount)
	dataDb = append(dataDb, id)

	build := strings.Join(values, ", ")
	queryNew := sql + " SET " + build + cadena

	return queryNew, dataDb
}
