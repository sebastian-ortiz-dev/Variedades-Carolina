package helpers

import (
	"io"
	"encoding/json"
	"mime/multipart"
	"net/http"
	"os"
	"slices"
)

func processImage(image *multipart.FileHeader) (bool, string){
	file, err := image.Open()
	if err != nil{
		return false, "No se pudo abrir la imagen"
	}

	defer file.Close()

	buffer := make([]byte, 512)
	n, err := file.Read(buffer)

	if err != nil && err != io.EOF {
		return false, "No se pudo leer la imagen"
	}

	tipo := http.DetectContentType(buffer[:n])

	extensions := os.Getenv("EXTENSIONS_ALLOWED")
	var typesAlloweds []string

	errNew := json.Unmarshal([]byte(extensions), &typesAlloweds)
	if errNew != nil{
		return false, "No se pudo cargar la lista de formatos"
	}

	if !slices.Contains(typesAlloweds, tipo){
		return false, "El formato de la imagen no está permitido"
	}

	return true, ""
}
