package helpers

import (
	"encoding/json"
	"github.com/google/uuid"
	"io"
	"mime/multipart"
	"net/http"
	"os"
	"path/filepath"
	"slices"
)

func ProcessImage(image *multipart.FileHeader) (bool, string) {
	file, err := image.Open()
	if err != nil {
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
	if errNew != nil {
		return false, "No se pudo cargar la lista de formatos"
	}

	if !slices.Contains(typesAlloweds, tipo) {
		return false, "El formato de la imagen no está permitido"
	}

	if _, err := file.Seek(0, io.SeekStart); err != nil {
		return false, "La imagen no se puedo rebobinar"
	}

	return true, ""
}

func UploadImage(image *multipart.FileHeader, path string) (bool, string, string) {
	if image == nil{
		return true, "", ""
	}

	file, err := image.Open()
	if err != nil {
		return false, "", "No se pudo abrir la imagen"
	}

	defer file.Close()

	nuevoNombre := uuid.New().String() + filepath.Ext(image.Filename)
	ruta := filepath.Join(path, nuevoNombre)

	route, err := os.Create(ruta)
	if err != nil {
		return false, "", "No se pudo crear el archivo de la imagen"
	}
	defer route.Close()

	if _, err := io.Copy(route, file); err != nil {
		return false, "", "No se pudo guardar la imagen"
	}

	return true, nuevoNombre, ""

}
