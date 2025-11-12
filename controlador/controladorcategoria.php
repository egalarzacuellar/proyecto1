<?php
require_once __DIR__ . '/../dato/categoria.php';

class CategoriaController {
    private $categoria;

    public function __construct() {
        $this->categoria = new Categoria();
    }

    public function listaCategoria() {
        return $this->categoria->obtenerTodas();
    }

    public function create($nombre, $descripcion) {
        return $this->categoria->crear($nombre, $descripcion);
    }

    public function update($id, $nombre, $descripcion) {
        return $this->categoria->actualizar($id, $nombre, $descripcion);
    }

    public function delete($id) {
        return $this->categoria->eliminar($id);
    }

}
?>
