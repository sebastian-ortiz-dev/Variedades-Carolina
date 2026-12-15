package repository

import (
	"context"
	"variedades_carolina/src/auth/models"
	"variedades_carolina/src/config"
)

func GetOneUser(ctx context.Context, email string) (*models.Usuario, *models.Rol, error){
	db := config.Poolglobal
	pool := db.Getpool()
	sql_query := `SELECT u.id_usuario_visual, u.nombre, u.password, u.correo, u.rol, r.nombre_rol, u.imagen  
	FROM autenticacion.usuarios u LEFT JOIN autenticacion.roles r ON u.rol = r.id_rol WHERE u.borrado = false AND u.correo = $1`
	
	user := &models.Usuario{}
	rol  := &models.Rol{}
	
	err := pool.QueryRow(ctx, sql_query, email).Scan(&user.IDUsuarioVisual, &user.Nombre, &user.Password, &user.Correo, 
		&user.Rol, &rol.NombreRol, &user.Imagen)

	if err != nil{
		return nil, nil, err
	}

	return user, rol, nil
}

func GetListUser(ctx context.Context, email string) (*[]models.Usuario, error){
	db := config.Poolglobal
	pool := db.Getpool()
	sql_query := "SELECT id_usuario_visual, nombre, correo FROM autenticacion.usuarios WHERE borrado=false ORDER BY id_usuario ASC "
	
	row, err := pool.Query(ctx, sql_query)

	if err != nil{
		return nil, err
	}

	var listUser []models.Usuario
	for row.Next(){
		var user models.Usuario
		err := row.Scan(
			&user.IDUsuarioVisual,
			&user.Nombre,
			&user.Correo,
		)
		if err != nil{
			return nil, err
		}
		listUser = append(listUser, user)
	}

	if err := row.Err(); err != nil{
		return nil, err
	}

	defer row.Close()

	return &listUser, nil
}

func GetOne(ctx context.Context, id_visual string) (*int, error){
	db := config.Poolglobal
	pool := db.Getpool()
	sql_query := `SELECT u.id_usuario FROM autenticacion.usuarios u WHERE u.borrado = false AND u.id_usuario_visual = $1`
	
	var id int
	
	err := pool.QueryRow(ctx, sql_query, id_visual).Scan(&id)

	if err != nil{
		return nil, err
	}

	return &id, nil
}