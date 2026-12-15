package DTOs

type CreateBankDTO struct {
	Nombre      string  `json:"nombre" binding:"required"`
	CodigoBanco *string `json:"codigo_banco"`
}

type UpdateBankDTO struct {
	Nombre      *string `json:"nombre"`
	CodigoBanco *string `json:"codigo_banco" binding:"max=4"`
}

type BankItemDTO struct {
	Id          string  `json:"id"`
	Nombre      string  `json:"nombre"`
	CodigoBanco *string `json:"codigo_banco"`
}
