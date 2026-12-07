interface User {
    authUserId: string;
    nombres: string;
    apellidos: string;
    correo: string;
    cedula: string;
    telefono: string;
    direccion: string;
    rol: string;
    carrera: string;
    estado: string;
    url_foto: string;

    uid?: string;
    email?: string;
    verify?: boolean;
    username?: string;
    urlUserImg?: string;
}

export default User;
