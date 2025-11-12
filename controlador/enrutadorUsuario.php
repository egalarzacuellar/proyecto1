<?php
require_once __DIR__ . '/controladorUsuario.php';

$accion = $_GET['accion'] ?? '';
$controller = new UsuarioControlador();//cambiar

$nombre=$_GET['nombre'] ?? '';
$email=$_GET['email'] ?? '';
$contraseña=$_GET['contraseña'] ?? '';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if ($accion === 'registrar') {
        echo $controller->registrar($nombre,$email,$contraseña);
    } elseif ($accion === 'login') {
        $resultado = $controller->login($nombre,$email,$contraseña);
        echo($resultado);
    }
}
?>