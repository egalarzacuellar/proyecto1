// Muestra el formulario de registro y oculta el de login
function showRegisterForm() {
    document.getElementById('loginForm').classList.remove('active'); // Oculta el formulario de login
    document.getElementById('registerForm').classList.add('active'); // Muestra el formulario de registro
    document.getElementById('registerLink').style.display = 'none'; // Oculta el enlace de registro
}

// Muestra el formulario de login y oculta el de registro
function showLoginForm() {
    document.getElementById('registerForm').classList.remove('active'); // Oculta el formulario de registro
    document.getElementById('loginForm').classList.add('active'); // Muestra el formulario de login
    document.getElementById('registerLink').style.display = 'block'; // Muestra el enlace de registro
}

// Función para iniciar sesión (aún sin implementación real)
function login() {
    // Aquí iría la lógica para el inicio de sesión.  
    // Deberías enviar los datos a tu backend para su validación.
    const email = document.getElementById('emailLogin').value; // Obtiene el valor del campo de correo
    const password = document.getElementById('passwordLogin').value; // Obtiene el valor del campo de contraseña

    const url = `../controlador/enrutadorUsuario.php?accion=login&email=${email}&contraseña=${password}`;

    fetch(url)
        .then(response => response.text())
        .then(data => {
            const data1 = JSON.parse(data);
            console.log('Respuesta del servidor:', data1.mensaje);

            // Guardar cada dato individualmente
            localStorage.setItem("id_usuario", data1.id_usuario);
            localStorage.setItem("nombre", data1.nombre);
            localStorage.setItem("rol", data1.rol);
            localStorage.setItem("mensaje", data1.mensaje);

            console.log("Nombre:", localStorage.getItem("nombre"));  // juan
            console.log("Rol:", localStorage.getItem("rol"));        // cliente

            // Alerta de inicio de sesión exitoso
            Swal.fire({
                title: "Inicio de sesión exitoso",
                text: "¡Bienvenido!",
                icon: "success",
                timer: 2000,
                showConfirmButton: false
            }).then(() => {
                if (data1.rol === "cliente") {
                    location.replace("http://localhost/basedatos/perfil/perfil.html");
                }
                if (data1.rol === "admin") {
                    // Redirección para admin (puedes personalizarla)
                    location.replace("http://localhost/basedatos/panelU/panel.html");
                }
            });
        })
        .catch(error => {
            console.error('Error:', error);
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Hubo un problema al iniciar sesión."
            });
        });
}

function register() {
    // Aquí iría la lógica para el registro.
    const name = document.getElementById('nameRegister').value;
    const email = document.getElementById('emailRegister').value;
    const password = document.getElementById('passwordRegister').value;
    const confirmPassword = document.getElementById('confirmPasswordRegister').value;

    if (password !== confirmPassword) {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: "Las contraseñas no coinciden.",
            confirmButtonText: "Revisar"
        });
        return;
    }

    const url = `../controlador/enrutadorUsuario.php?accion=registrar&nombre=${name}&email=${email}&contraseña=${password}`;

    fetch(url)
        .then(response => response.text())
        .then(data => {
            console.log('Respuesta del servidor:', data);

            Swal.fire({
                title: "¿Estás seguro de registrarte?",
                text: "Tus datos serán guardados",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#3085d6",
                cancelButtonColor: "#d33",
                confirmButtonText: "Sí, registrarme"
            }).then((result) => {
                if (result.isConfirmed) {
                    Swal.fire({
                        title: "¡Registrado!",
                        text: "Tu cuenta fue creada con éxito.",
                        icon: "success",
                        timer: 2000,
                        showConfirmButton: false
                    }).then(() => {
                        showLoginForm(); // Redirigir al formulario de login
                    });
                }
            });
        })
        .catch(error => {
            console.error('Error:', error);
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Hubo un problema al registrar. Intenta de nuevo.",
            });
        });
}
