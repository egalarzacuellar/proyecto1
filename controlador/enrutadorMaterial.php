<?php
require_once  '../controlador/MaterialDigitalController.php';

$controller = new MaterialDigitalController();
$accion = $_GET['accion'] ?? '';

if ($accion == "lista") {
    $data = $controller->listaMateriales();
    header('Content-Type: application/json');
    echo json_encode($data);
    exit;
}

if ($accion == "crear") {
    $titulo = $_POST['titulo'] ?? '';
    $descripcion = $_POST['descripcion'] ?? '';
    $formato = $_POST['formato'] ?? '';
    $precio = $_POST['precio'] ?? 0;
    $fecha_publicacion = $_POST['fecha_publicacion'] ?? null;
    $id_categoria = $_POST['id_categoria'] ?? null;

    $archivo_file = $_FILES['archivo'] ?? null;
    $imagen_file = $_FILES['imagen'] ?? null;

    $success = $controller->create($titulo, $descripcion, $formato, $archivo_file, $precio, $fecha_publicacion, $id_categoria, $imagen_file);
    echo json_encode(['success' => $success]);
    exit;
}

if ($accion == "eliminar") {
    $id = $_POST['id'] ?? 0;
    $success = $controller->delete($id);
    echo json_encode(['success' => $success]);
    exit;
}

// Si la acción no existe
http_response_code(400);
echo json_encode(['error' => 'Acción no válida']);
