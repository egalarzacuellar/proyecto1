<?php
require_once __DIR__ . '/../dato/usuario.php';
session_start();

class UsuarioControlador {
    private $usuario;

    public function __construct() {
        $this->usuario = new Usuario();
    }

    public function registrar($nombre,$email,$contraseña) {
        $nombre = trim($nombre);
        $email = trim($email);
        

        if (empty($nombre) || empty($email) || empty($contraseña)) {
            return "Todos los campos son obligatorios.";
        }

        if ($this->usuario->buscarPorEmail($email)) {
            return "Este correo ya está registrado.";
        }

        $registrado = $this->usuario->registrar($nombre, $email, $contraseña);

        if ($registrado) {
            return "Registro exitoso. Ahora puedes iniciar sesión.";
        } else {
            return "Ocurrió un error al registrar.";
        }
    }

    public function login($nombre,$email,$contraseña) {
        $email = trim($email);
        

        if (empty($email) || empty($contraseña)) {
            return "Debe ingresar correo y contraseña.";
        }

        $usuario = $this->usuario->buscarPorEmail($email);

        if ($usuario && password_verify($contraseña, $usuario['contraseña'])) {
            $_SESSION['id_usuario'] = $usuario['id_usuario'];
            $_SESSION['nombre'] = $usuario['nombre'];
            $_SESSION['rol'] = $usuario['rol'];
            
            return   json_encode([
                'id_usuario' => $_SESSION['id_usuario'] ?? null,
                'nombre'     => $_SESSION['nombre'] ?? null,
                'rol'        => $_SESSION['rol'] ?? null,
                'mensaje'    => "Login Correcto"
            ]);
            
           
        } else {
            return "Correo o contraseña incorrectos.";
        }
    }
}
?>