const fileUpload = document.getElementById('file-upload'); // Referencia al campo de carga de archivos
const uploadButton = document.querySelector('.subir'); // Referencia al botón de subir
const regresarButton = document.querySelector('.regresar'); // Referencia al botón de regresar
const paymentMethodSelect = document.getElementById('payment-method'); // Referencia al selector de métodos de pago
const paymentImageContainer = document.getElementById('payment-image-container'); // Contenedor para la imagen del método de pago

// Evento para detectar cambios en el archivo seleccionado
fileUpload.addEventListener('change', () => {
    const file = fileUpload.files[0]; // Obtiene el archivo seleccionado
    if (file) {
        console.log("Archivo seleccionado:", file.name, file.type, file.size); // Muestra información del archivo en la consola
    } else {
        console.log("No file selected."); // Muestra mensaje si no hay archivo seleccionado
    }
});

// Evento para cambiar la imagen del método de pago según la selección
paymentMethodSelect.addEventListener('change', () => {
    const selectedMethod = paymentMethodSelect.value; // Obtiene el método de pago seleccionado
    let imagePath = ''; // Variable para almacenar la ruta de la imagen

    // Cambia la imagen según el método de pago seleccionado
    switch (selectedMethod) {
        case 'qr':
            imagePath = 'imagen comprovante/yape.jpeg'; // Ruta a la imagen QR de YAPE
            break;
        case 'cuenta':
            imagePath = 'imagen comprovante/banco_union.jpeg'; // Ruta a la imagen de cuenta bancaria
            break;
        case 'tigo-money':
            imagePath = 'imagen comprovante/Tigomoney.jpeg'; // Ruta a la imagen QR de Tigo Money
            break;
        default:
            imagePath = '';
    }

    // Muestra la imagen correspondiente en el contenedor
    paymentImageContainer.innerHTML = imagePath ? `<img src="${imagePath}" alt="${selectedMethod} Image">` : '';
});

// Evento para simular la subida del archivo y el método de pago
uploadButton.addEventListener('click', () => {
    const file = fileUpload.files[0]; // Obtiene el archivo seleccionado
    const paymentMethod = paymentMethodSelect.value; // Obtiene el método de pago seleccionado

    // Verifica si se ha seleccionado un archivo
    if (!file) {
        alert('Por favor, selecciona un archivo.'); // Muestra alerta si no se selecciona un archivo
        return;
    }

    const formData = new FormData(); // Crea un nuevo FormData para enviar los datos
    formData.append('file', file); // Añade el archivo al FormData
    formData.append('paymentMethod', paymentMethod); // Añade el método de pago seleccionado

    // Aquí iría el código para subir el archivo al servidor usando fetch o XMLHttpRequest
    // ... (código de subida al servidor) ...

    // Simula la subida del comprobante y muestra un mensaje
    alert("Simulando la subida del comprobante con método de pago: " + paymentMethod);
});

// Evento para el botón de regresar
regresarButton.addEventListener('click', () => {
    // Regresa a la página principal (index.html)
    window.location.href = '../index.html';
});
