<?php
require_once __DIR__ . '/../dato/carrito.php';
session_start();

class CarritoControlador {
    private $carrito;

    public function __construct() {
        $this->carrito = new Carrito();
    }

    public function agregar($id_material, $cantidad, $precio_unitario) {
        // Verificar si el usuario está logueado
        if (!isset($_SESSION['id_usuario'])) {
            return json_encode(['success' => false, 'mensaje' => 'Debe iniciar sesión']);
        }

        $id_usuario = $_SESSION['id_usuario'];
        
        if ($this->carrito->agregar($id_usuario, $id_material, $cantidad, $precio_unitario)) {
            $total_items = $this->carrito->contarItems($id_usuario);
            return json_encode([
                'success' => true, 
                'mensaje' => 'Producto agregado al carrito',
                'total_items' => $total_items
            ]);
        } else {
            return json_encode(['success' => false, 'mensaje' => 'Error al agregar producto']);
        }
    }

    public function obtener() {
        if (!isset($_SESSION['id_usuario'])) {
            return json_encode(['success' => false, 'mensaje' => 'Debe iniciar sesión']);
        }

        $id_usuario = $_SESSION['id_usuario'];
        $items = $this->carrito->obtenerPorUsuario($id_usuario);
        $total = $this->carrito->obtenerTotal($id_usuario);
        
        return json_encode([
            'success' => true,
            'items' => $items,
            'total' => $total
        ]);
    }

    public function actualizar($id_carrito, $cantidad) {
        if (!isset($_SESSION['id_usuario'])) {
            return json_encode(['success' => false, 'mensaje' => 'Debe iniciar sesión']);
        }

        if ($this->carrito->actualizarCantidad($id_carrito, $cantidad)) {
            $id_usuario = $_SESSION['id_usuario'];
            $total = $this->carrito->obtenerTotal($id_usuario);
            return json_encode([
                'success' => true, 
                'mensaje' => 'Cantidad actualizada',
                'total' => $total
            ]);
        } else {
            return json_encode(['success' => false, 'mensaje' => 'Error al actualizar']);
        }
    }

    public function eliminar($id_carrito) {
        if (!isset($_SESSION['id_usuario'])) {
            return json_encode(['success' => false, 'mensaje' => 'Debe iniciar sesión']);
        }

        if ($this->carrito->eliminar($id_carrito)) {
            $id_usuario = $_SESSION['id_usuario'];
            $total = $this->carrito->obtenerTotal($id_usuario);
            $total_items = $this->carrito->contarItems($id_usuario);
            return json_encode([
                'success' => true, 
                'mensaje' => 'Producto eliminado',
                'total' => $total,
                'total_items' => $total_items
            ]);
        } else {
            return json_encode(['success' => false, 'mensaje' => 'Error al eliminar']);
        }
    }

    public function vaciar() {
        if (!isset($_SESSION['id_usuario'])) {
            return json_encode(['success' => false, 'mensaje' => 'Debe iniciar sesión']);
        }

        $id_usuario = $_SESSION['id_usuario'];
        
        if ($this->carrito->vaciar($id_usuario)) {
            return json_encode([
                'success' => true, 
                'mensaje' => 'Carrito vaciado',
                'total_items' => 0
            ]);
        } else {
            return json_encode(['success' => false, 'mensaje' => 'Error al vaciar carrito']);
        }
    }

    public function contarItems() {
        if (!isset($_SESSION['id_usuario'])) {
            return json_encode(['success' => false, 'total_items' => 0]);
        }

        $id_usuario = $_SESSION['id_usuario'];
        $total_items = $this->carrito->contarItems($id_usuario);
        
        return json_encode([
            'success' => true,
            'total_items' => $total_items
        ]);
    }
}
?>
