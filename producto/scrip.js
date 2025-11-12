// ==============================
// VARIABLES Y SELECCIÓN DE ELEMENTOS DEL DOM
// ==============================
const carrito = []; // Array para almacenar los productos del carrito
const listaCarrito = document.getElementById('lista-carrito');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');
const productos = document.querySelectorAll('.product');

sessionStorage();

// ==============================
// AGREGAR PRODUCTO AL CARRITO
// ==============================
productos.forEach(producto => {
  const agregarBtn = producto.querySelector('.agregar-carrito');
  agregarBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const id = agregarBtn.dataset.id;
    const nombre = producto.querySelector('h3').textContent;
    const precio = parseFloat(producto.querySelector('.precio').textContent.replace('Bs', '').trim()); // Cambiar el símbolo de USD a Bs
    const imagen = producto.querySelector('img').src;

    // Función para agregar un producto al carrito
    agregarAlCarrito(id, nombre, precio, imagen);
  });
});

//funcion verificar session()

function sessionStorage()
{

  // Verificamos si hay algo en sessionStorage (por ejemplo, el nombre del usuario)
  if (localStorage.length === 0) {
    console.log("La sessionStorage está limpia.");
    document.getElementById("loginItem1").style.display = "none";
  } else {
    console.log("localStorage contiene datos.");
    document.getElementById("loginItem").style.display = "none";
    const nombre = localStorage.getItem("nombre");
    document.getElementById("usuario").textContent = nombre;
  }

}

//funcion eliminar session()
function cerrarSession() {
  

  localStorage.clear();
  console.log("session limpiada");
  location.replace("http://localhost:8080/proyecto/");
}

// Función para agregar un producto al carrito
function agregarAlCarrito(id, nombre, precio, imagen) {
  const producto = {
    id: id,
    nombre: nombre,
    precio: precio,
    imagen: imagen,
    cantidad: 1
  };

  // Verificar si el producto ya fue agregado
  const existe = carrito.some(p => p.id === producto.id);

  if (existe) {
    // Si ya existe, aumentamos la cantidad
    const index = carrito.findIndex(p => p.id === producto.id);
    carrito[index].cantidad++;
  } else {
    // Si no existe, lo agregamos
    carrito.push(producto);
  }

  // Actualizar el carrito
  actualizarCarrito();
}

// ==============================
// ACTUALIZAR CARRITO EN LA INTERFAZ
// ==============================
function actualizarCarrito() {
  // Vaciar el contenido anterior del carrito (tbody)
  listaCarrito.querySelector('tbody').innerHTML = '';

  // Recorrer el carrito y agregar los productos a la tabla
  carrito.forEach(producto => {
    const row = listaCarrito.querySelector('tbody').insertRow();
    const imgCell = row.insertCell();
    const nombreCell = row.insertCell();
    const precioCell = row.insertCell();
    const accionesCell = row.insertCell();

    // Añadir la información del producto a cada celda de la fila
    imgCell.innerHTML = `<img src="${producto.imagen}" width="50">`;
    nombreCell.textContent = producto.nombre;
    
    // Mostrar el precio redondeado sin centavos
    precioCell.textContent = `Bs ${Math.round(producto.precio)}`;  // Redondeado a entero sin decimales
    accionesCell.innerHTML = `<button class="btn-2" data-id="${producto.id}">Eliminar</button>`;

    // Permitir eliminar producto al hacer clic en el botón
    const eliminarBtn = accionesCell.querySelector('button');
    eliminarBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = eliminarBtn.dataset.id;
      eliminarDelCarrito(id);
    });
  });

  // Llamar a la función para actualizar el total
  actualizarTotalCarrito();

  // Mostrar u ocultar la tabla del carrito según contenido
  if (carrito.length === 0) {
    // Ocultar el carrito
    listaCarrito.style.display = 'none';
  } else {
    // Mostrar el carrito
    listaCarrito.style.display = 'block';
  }
}

// ==============================
// CALCULAR Y MOSTRAR TOTAL DEL CARRITO
// ==============================
function actualizarTotalCarrito() {
  let total = 0;
  carrito.forEach(producto => {
    total += producto.precio * producto.cantidad;
  });

  // Busca el elemento donde mostrar el total
  const totalElement = document.getElementById('total-carrito');
  if (totalElement) {
    totalElement.textContent = `Total: Bs ${Math.round(total)}`;  // Redondear el total a entero
  }
}
