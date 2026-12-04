export interface ListParameters{
    q: 				string;
	cursor: 		string;
	limit:			number;
	categoria:		string;
	lowStock:		boolean;
} 

export interface GetInventoryCatalog{
    id_product_visual:        	string;
	product_codigo_barra:     	string;
	nombre:          			string;
	imagen:			 			string;
    cantidad:        			number;
	precio_compra:      		number;
	porcentaje_ganancia:  		number;
	categoria:    	 			string;
	medida:       	 			string;
	iva:						number;
}

export interface ListCatalogComplete{
    products:		GetInventoryCatalog[];
	nextCursor:		string;
	more:			boolean;
}

export interface OneProduct{
	id_product_visual:		string;
	product_codigo_barra:	string;
	nombre:					string;
	imagen:					string;
	cantidad:				number;
	precio_compra:			number;
	porcentaje_ganancia:	number;
	descripcion:			string;
	categoria:				string;
	medida:					string;
	ultimo_movimiento:		boolean;
	iva:					number;
	cantidad_minima:		number;
	fecha_creacion:			string;
	borrado:				boolean;
}

export interface ProductoForm{
	nombre: string;
	product_codigo_barra: string;
	id_categoria: string;
	id_medida: string;
	iva: string | number;
	precio_compra: number;
	porcentaje_ganancia: number;
	cantidad_minima: number;
	descripcion: string;
}

export interface UpdateProductI{
	id: string;
	nombre?: string;
	product_codigo_barra?: string;
	precio_compra?: string | number;
	porcentaje_ganancia?: string | number;
	descripcion?: string;
	categoria?: string;
	medida?: string;
	iva?: string | number;
	cantidad_minima?: string | number;
	imagen?: File;
}