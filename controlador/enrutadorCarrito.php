<?php
require_once __DIR__ . '/controladorCarrito.php';

header('Content-Type: application/json');

$controlador = new CarritoControlador();
$accion = $_POST['accion'] ?? $_GET['accion'] ?? '';

switch ($accion) {
    case 'agregar':
        $id_material = $_POST['id_material'] ?? 0;
        $cantidad = $_POST['cantidad'] ?? 1;
        $precio_unitario = $_POST['precio_unitario'] ?? 0;
        echo $controlador->agregar($id_material, $cantidad, $precio_unitario);
        break;

    case 'obtener':
        echo $controlador->obtener();
        break;

    case 'actualizar':
        $id_carrito = $_POST['id_carrito'] ?? 0;
        $cantidad = $_POST['cantidad'] ?? 1;
        echo $controlador->actualizar($id_carrito, $cantidad);
        break;

    case 'eliminar':
        $id_carrito = $_POST['id_carrito'] ?? 0;
        echo $controlador->eliminar($id_carrito);
        break;

    case 'vaciar':
        echo $controlador->vaciar();
        break;

    case 'contar':
        echo $controlador->contarItems();
        break;

    default:
        echo json_encode(['success' => false, 'mensaje' => 'Acción no válida']);
        break;
}
?>
