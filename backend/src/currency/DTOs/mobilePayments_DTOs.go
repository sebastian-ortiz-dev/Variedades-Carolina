package DTOs

type MobilePaymentsQueryFilterDTO struct {
	Activo bool `form:"activo"`
}

type MobilePaymentItemDTO struct {
	Id            string    `json:"id"`
	NombreUsuario string  `json:"nombre_usuario"`
	Telefono      string  `json:"telefono"`
	CedulaRif     string  `json:"cedula_rif"`
	NombreBanco   string  `json:"nombre_banco"`
	CodigoBanco   *string `json:"codigo_banco"`
	Tipo          string  `json:"tipo"`
}

type MobileOnePaymentItemDTO struct {
	Id            string    `json:"id"`
	Telefono      string  `json:"telefono"`
	CedulaRif     string  `json:"cedula_rif"`
}

type CreateMobilePaymentDTO struct {
	Telefono  string  `json:"telefono" binding:"required"`
	IdBanco   string  `json:"id_banco" binding:"required"`
	CedulaRif string  `json:"cedula_rif" binding:"required"`
	Tipo      string  `json:"tipo" binding:"required"`
	IdUser    *string `json:"id_user"`
}

type UpdateMobilePaymentDTO struct {
	Telefono  *string `json:"telefono"`
	IdBanco   *string `json:"id_banco"`
	CedulaRif *string `json:"cedula_rif"`
	Tipo      *string `json:"tipo"`
	IdUser    *string `json:"id_user"`
}
