<?php
require_once __DIR__ . '/conexion.php';

class Carrito {
    private $conn;

    public function __construct() {
        $this->conn = Conexion::conectar();
    }

    // Agregar producto al carrito
    public function agregar($id_usuario, $id_material, $cantidad, $precio_unitario) {
        // Verificar si ya existe el producto en el carrito
        $stmt = $this->conn->prepare("SELECT id_carrito, cantidad FROM carrito WHERE id_usuario = ? AND id_material = ?");
        $stmt->bind_param("ii", $id_usuario, $id_material);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows > 0) {
            // Ya existe, actualizar cantidad
            $row = $result->fetch_assoc();
            $nueva_cantidad = $row['cantidad'] + $cantidad;
            $stmt = $this->conn->prepare("UPDATE carrito SET cantidad = ?, fecha_actualizado = NOW() WHERE id_carrito = ?");
            $stmt->bind_param("ii", $nueva_cantidad, $row['id_carrito']);
            return $stmt->execute();
        } else {
            // No existe, insertar nuevo
            $stmt = $this->conn->prepare("INSERT INTO carrito (id_usuario, id_material, cantidad, precio_unitario) VALUES (?, ?, ?, ?)");
            $stmt->bind_param("iiid", $id_usuario, $id_material, $cantidad, $precio_unitario);
            return $stmt->execute();
        }
    }

    // Obtener todos los productos del carrito de un usuario
    public function obtenerPorUsuario($id_usuario) {
        $stmt = $this->conn->prepare("
            SELECT c.*, m.titulo, m.descripcion, m.url_archivo 
            FROM carrito c
            INNER JOIN materialesdigitales m ON c.id_material = m.id_material
            WHERE c.id_usuario = ?
            ORDER BY c.fecha_agregado DESC
        ");
        $stmt->bind_param("i", $id_usuario);
        $stmt->execute();
        $result = $stmt->get_result();
        
        $items = [];
        while ($row = $result->fetch_assoc()) {
            $items[] = $row;
        }
        return $items;
    }

    // Actualizar cantidad de un producto
    public function actualizarCantidad($id_carrito, $cantidad) {
        $stmt = $this->conn->prepare("UPDATE carrito SET cantidad = ?, fecha_actualizado = NOW() WHERE id_carrito = ?");
        $stmt->bind_param("ii", $cantidad, $id_carrito);
        return $stmt->execute();
    }

    // Eliminar un producto del carrito
    public function eliminar($id_carrito) {
        $stmt = $this->conn->prepare("DELETE FROM carrito WHERE id_carrito = ?");
        $stmt->bind_param("i", $id_carrito);
        return $stmt->execute();
    }

    // Vaciar todo el carrito de un usuario
    public function vaciar($id_usuario) {
        $stmt = $this->conn->prepare("DELETE FROM carrito WHERE id_usuario = ?");
        $stmt->bind_param("i", $id_usuario);
        return $stmt->execute();
    }

    // Obtener total del carrito
    public function obtenerTotal($id_usuario) {
        $stmt = $this->conn->prepare("
            SELECT SUM(cantidad * precio_unitario) as total 
            FROM carrito 
            WHERE id_usuario = ?
        ");
        $stmt->bind_param("i", $id_usuario);
        $stmt->execute();
        $result = $stmt->get_result();
        $row = $result->fetch_assoc();
        return $row['total'] ?? 0;
    }

    // Contar items en el carrito
    public function contarItems($id_usuario) {
        $stmt = $this->conn->prepare("SELECT COUNT(*) as total FROM carrito WHERE id_usuario = ?");
        $stmt->bind_param("i", $id_usuario);
        $stmt->execute();
        $result = $stmt->get_result();
        $row = $result->fetch_assoc();
        return $row['total'] ?? 0;
    }
}
?>
