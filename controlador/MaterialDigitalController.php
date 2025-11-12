<?php
require_once '../dato/MaterialDigital.php';

class MaterialDigitalController {
    private $material;

    public function __construct() {
        $this->material = new MaterialDigital();
    }

    public function listaMateriales() {
        return $this->material->obtenerTodos();
    }

    public function getById($id) {
        return $this->material->obtenerPorId($id);
    }

    public function create($titulo, $descripcion, $formato, $archivo_file, $precio, $fecha_publicacion, $id_categoria, $imagen_file) {
        return $this->material->crear($titulo, $descripcion, $formato, $archivo_file, $precio, $fecha_publicacion, $id_categoria, $imagen_file);
    }

    public function update($id_material, $titulo, $descripcion, $formato, $archivo_file, $precio, $fecha_publicacion, $id_categoria, $imagen_file) {
        // Este método solo funcionará si implementas `actualizar()` en el modelo para manejar archivos también
        return $this->material->actualizar($id_material, $titulo, $descripcion, $formato, $archivo_file, $precio, $fecha_publicacion, $id_categoria, $imagen_file);
    }

    public function delete($id_material) {
        return $this->material->eliminar($id_material);
    }
}
?>
