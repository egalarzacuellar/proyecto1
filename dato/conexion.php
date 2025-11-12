<?php
class Conexion {
    public static function conectar() {
        $host = "localhost"; // usuario
        $user = "root";      // contraseña
        $pass = "";
        $db = "rinconeduca";

        $conn = new mysqli($host, $user, $pass, $db);
        if ($conn->connect_error) {
            die("Error de conexión: " . $conn->connect_error);
        }
        return $conn;
    }
}

?>