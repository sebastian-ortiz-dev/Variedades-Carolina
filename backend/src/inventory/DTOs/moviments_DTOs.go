package DTOs

import (
	"mime/multipart"
)

type AllMovimients struct {
	Id     string `json:"id"`
	Nombre string `json:"nombre"`
}

type CreateMovementDTO struct {
	MovementTypeID     string                `json:"id_tipo_movimiento" form:"id_tipo_movimiento" validate:"required"`
	ProductID          string                `json:"id_producto" form:"id_producto"`
	UserID             string                `json:"id_usuario" form:"id_usuario" validate:"required"`
	Quantity           int                   `json:"cantidad" form:"cantidad" validate:"required,gt=0"`
	Description        *string               `json:"descripcion,omitempty" form:"descripcion"`
	ProductCodigoBarra *string               `json:"product_codigo_barra" form:"product_codigo_barra"`
	Nombre             *string               `json:"nombre" form:"nombre"`
	PrecioCompra       *float64              `json:"precio_compra" form:"precio_compra"`
	PorcentajeGanancia *float64              `json:"porcentaje_ganancia" form:"porcentaje_ganancia"`
	IDCategoria        *string               `json:"id_categoria" form:"id_categoria"`
	IDMedida           *string               `json:"id_medida" form:"id_medida"`
	DescriptionPro     *string               `json:"descripcion_producto" form:"descripcion_producto"`
	CantidadMinima     *int                  `json:"cantidad_minima" form:"cantidad_minima"`
	Iva                *string               `json:"iva" form:"iva"`
	Imagen             *multipart.FileHeader `form:"imagen"`
}
