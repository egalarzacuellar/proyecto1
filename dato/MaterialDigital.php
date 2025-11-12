<?php
require_once __DIR__ . '/conexion.php';

class MaterialDigital {
    private $conn;

    public function __construct() {
        $this->conn = Conexion::conectar();
    }

    public function obtenerTodos() {
        $sql = "SELECT m.*, c.nombre_categoria
            FROM materialesdigitales m
            LEFT JOIN categorias c ON m.id_categoria = c.id_categoria
            ORDER BY m.id_material DESC";
        $result = $this->conn->query($sql);

        $materiales = [];
        while ($row = $result->fetch_assoc()) {
            $materiales[] = $row;
        }
        return $materiales;
    }

    public function crear($titulo, $descripcion, $formato, $archivo_file, $precio, $fecha_publicacion, $id_categoria, $imagen_file) {
    // Carpeta donde se guardarán los archivos
    $carpeta_destino = __DIR__ . '/Material/';
    $ruta_archivo = null;
    $ruta_imagen = null;

    // Subir archivo principal (material digital)
    if ($archivo_file && $archivo_file['tmp_name']) {
        $nombre_archivo = time() . '_' . basename($archivo_file['name']);
        $destino_archivo = $carpeta_destino . $nombre_archivo;

        if (move_uploaded_file($archivo_file['tmp_name'], $destino_archivo)) {
            $ruta_archivo = 'Material/' . $nombre_archivo;
        } else {
            return false; // Error al subir el archivo
        }
    }

    // Subir imagen del material
    if ($imagen_file && $imagen_file['tmp_name']) {
        $nombre_imagen = time() . '_' . basename($imagen_file['name']);
        $destino_imagen = $carpeta_destino . $nombre_imagen;

        if (move_uploaded_file($imagen_file['tmp_name'], $destino_imagen)) {
            $ruta_imagen = 'uploads/' . $nombre_imagen;
        } else {
            return false; // Error al subir la imagen
        }
    }

    // Insertar en la base de datos
    $stmt = $this->conn->prepare("
        INSERT INTO materialesdigitales (titulo, descripcion, formato, url_archivo, precio, fecha_publicacion, id_categoria, imagen)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    ");

    $stmt->bind_param("ssssdiss", $titulo, $descripcion, $formato, $ruta_archivo, $precio, $fecha_publicacion, $id_categoria, $ruta_imagen);
    return $stmt->execute();
}


    public function actualizar($id_material, $titulo, $descripcion, $formato, $url_archivo, $precio, $fecha_publicacion, $id_categoria) {
        $stmt = $this->conn->prepare("
            UPDATE materialesdigitales 
            SET titulo = ?, descripcion = ?, formato = ?, url_archivo = ?, precio = ?, fecha_publicacion = ?, id_categoria = ?
            WHERE id_material = ?
        ");
        $stmt->bind_param("ssssdsii", $titulo, $descripcion, $formato, $url_archivo, $precio, $fecha_publicacion, $id_categoria, $id_material);
        return $stmt->execute();
    }

    public function eliminar($id_material) {
        $stmt = $this->conn->prepare("DELETE FROM materialesdigitales WHERE id_material = ?");
        $stmt->bind_param("i", $id_material);
        return $stmt->execute();
    }

    public function obtenerPorId($id_material) {
        $stmt = $this->conn->prepare("SELECT * FROM materialesdigitales WHERE id_material = ?");
        $stmt->bind_param("i", $id_material);
        $stmt->execute();
        $resultado = $stmt->get_result();
        return $resultado->fetch_assoc();
    }
}
?>
