// ==============================
// VARIABLES Y SELECCIÓN DE ELEMENTOS DEL DOM
// ==============================
const listaCarrito = document.getElementById('lista-carrito');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');
const productos = document.querySelectorAll('.product');

// Verificar sesión y cargar carrito
sessionStorage();
cargarCarritoDesdeDB();

// ==============================
// AGREGAR PRODUCTO AL CARRITO
// ==============================
productos.forEach(producto => {
  const agregarBtn = producto.querySelector('.agregar-carrito');
  agregarBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const id = agregarBtn.dataset.id;
    const nombre = producto.querySelector('h3').textContent;
    const precio = parseFloat(producto.querySelector('.precio').textContent.replace('Bs', '').trim());
    const imagen = producto.querySelector('img').src;

    agregarAlCarrito(id, nombre, precio, imagen);
  });
});

function sessionStorage() {
  if (localStorage.length === 0) {
    document.getElementById("loginItem1").style.display = "none";
  } else {
    document.getElementById("loginItem").style.display = "none";
    const nombre = localStorage.getItem("nombre");
    document.getElementById("usuario").textContent = nombre;
  }
}

function cerrarSession() {
  localStorage.clear();
  location.replace("http://localhost/basedatos/");
}

function agregarAlCarrito(id, nombre, precio, imagen) {
  // Verificar si hay sesión activa
  if (localStorage.length === 0) {
    Swal.fire({
      icon: 'warning',
      title: 'Inicie sesión',
      text: 'Debe iniciar sesión para agregar productos al carrito'
    });
    return;
  }

  // Enviar a la base de datos
  fetch('controlador/enrutadorCarrito.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: `accion=agregar&id_material=${id}&cantidad=1&precio_unitario=${precio}`
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      Swal.fire({
        position: 'center',
        icon: 'success',
        title: `${nombre} agregado al carrito`,
        showConfirmButton: false,
        timer: 1500,
        timerProgressBar: true
      });
      cargarCarritoDesdeDB();
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: data.mensaje
      });
    }
  })
  .catch(error => {
    console.error('Error:', error);
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'Error al agregar al carrito'
    });
  });
}

// ==============================
// CARGAR CARRITO DESDE LA BASE DE DATOS
// ==============================
function cargarCarritoDesdeDB() {
  if (localStorage.length === 0) {
    return; // No hay sesión, no cargar carrito
  }

  fetch('controlador/enrutadorCarrito.php?accion=obtener')
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      mostrarCarritoEnInterfaz(data.items, data.total);
    }
  })
  .catch(error => {
    console.error('Error al cargar carrito:', error);
  });
}

// ==============================
// MOSTRAR CARRITO EN LA INTERFAZ
// ==============================
function mostrarCarritoEnInterfaz(items, total) {
  listaCarrito.querySelector('tbody').innerHTML = '';

  if (items.length === 0) {
    listaCarrito.style.display = 'none';
    const totalElement = document.getElementById('total-carrito');
    if (totalElement) {
      totalElement.textContent = 'Total: Bs 0.00';
    }
    return;
  }

  items.forEach(item => {
    const row = listaCarrito.querySelector('tbody').insertRow();
    const imgCell = row.insertCell();
    const nombreCell = row.insertCell();
    const precioCell = row.insertCell();
    const accionesCell = row.insertCell();

    // Usar imagen genérica si no hay url_archivo
    const imagenUrl = item.url_archivo ? 'images/cuad inic.jpeg' : 'images/cuad inic.jpeg';
    
    imgCell.innerHTML = `<img src="${imagenUrl}" width="50">`;
    nombreCell.textContent = item.titulo;
    const subtotal = item.cantidad * item.precio_unitario;
    precioCell.textContent = `Bs ${Math.round(subtotal)}`;
    accionesCell.innerHTML = `<button class="btn-2" data-id="${item.id_carrito}">Eliminar</button>`;

    const eliminarBtn = accionesCell.querySelector('button');
    eliminarBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = eliminarBtn.dataset.id;
      eliminarDelCarrito(id);
    });
  });

  const totalElement = document.getElementById('total-carrito');
  if (totalElement) {
    totalElement.textContent = `Total: Bs ${Math.round(total)}`;
  }

  listaCarrito.style.display = 'block';
}

// ==============================
// ELIMINAR PRODUCTO DEL CARRITO
// ==============================
function eliminarDelCarrito(id_carrito) {
  fetch('controlador/enrutadorCarrito.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: `accion=eliminar&id_carrito=${id_carrito}`
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      cargarCarritoDesdeDB();
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: data.mensaje
      });
    }
  })
  .catch(error => {
    console.error('Error:', error);
  });
}

// ==============================
// VACIAR CARRITO
// ==============================
if (vaciarCarritoBtn) {
  vaciarCarritoBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    if (localStorage.length === 0) {
      return;
    }

    fetch('controlador/enrutadorCarrito.php', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'accion=vaciar'
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Carrito vaciado',
          timer: 1500,
          showConfirmButton: false
        });
        cargarCarritoDesdeDB();
      }
    })
    .catch(error => {
      console.error('Error:', error);
    });
  });
}
