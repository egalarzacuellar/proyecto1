<?php
require_once __DIR__ . '/controladorcategoria.php';

$controller = new CategoriaController();


$accion = $_GET['accion'] ?? '';
if($accion=="lista")
{
$data = $controller->listaCategoria();

header('Content-Type: application/json');
echo json_encode($data);
}
if($accion=="crear")
{
$nombre = $_POST['nombre'] ?? '';
$descripcion = $_POST['descripcion'] ?? '';
$success = $controller->create($nombre, $descripcion);
echo json_encode(['success' => $success]);
}
if($accion=="eliminar")
{
$id = $_POST['id'] ?? 0;

$success = $controller->delete($id);

echo json_encode(['success' => $success]);
}

?>
