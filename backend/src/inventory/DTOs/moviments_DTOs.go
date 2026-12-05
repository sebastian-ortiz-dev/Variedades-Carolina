package DTOs

import (
	"mime/multipart"
)

type AllMovimients struct {
	Id     string `json:"id"`
	Nombre string `json:"nombre"`
}

type CreateMovementDTO struct {
	MovementTypeID     string                `form:"id_tipo_movimiento" validate:"required"`
	ProductID          string                `form:"id_producto"`
	UserID             string                `form:"id_usuario" validate:"required"`
	Quantity           int                   `form:"cantidad" validate:"required,gt=0"`
	Description        *string               `form:"descripcion"`
	ProductCodigoBarra *string               `form:"product_codigo_barra"`
	Nombre             *string               `form:"nombre"`
	PrecioCompra       *float64              `form:"precio_compra"`
	PorcentajeGanancia *float64              `form:"porcentaje_ganancia"`
	IDCategoria        *string               `form:"id_categoria"`
	IDMedida           *string               `form:"id_medida"`
	DescriptionPro     *string               `form:"descripcion_producto"`
	CantidadMinima     *int                  `form:"cantidad_minima"`
	Iva                *string               `form:"iva"`
	Imagen             *multipart.FileHeader `form:"imagen"`
}
