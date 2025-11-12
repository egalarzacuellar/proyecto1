<?php
require_once __DIR__ . '/conexion.php';

class Usuario {
    private $conn;

    public function __construct() {
        $this->conn = Conexion::conectar();
    }

    public function buscarPorEmail($email) {
        $stmt = $this->conn->prepare("SELECT * FROM Usuarios WHERE email = ?");
        $stmt->bind_param("s", $email);
        $stmt->execute();
        return $stmt->get_result()->fetch_assoc();
    }

    public function registrar($nombre, $email, $contraseña, $rol = 'cliente') {
        $hash = password_hash($contraseña, PASSWORD_BCRYPT);
        $stmt = $this->conn->prepare("INSERT INTO Usuarios (nombre, email, contraseña, rol) VALUES (?, ?, ?, ?)");
        $stmt->bind_param("ssss", $nombre, $email, $hash, $rol);
        return $stmt->execute();
    }
}
?>