// Variables globales
let currentUser = null;
let isEditing = false;

// Inicialización cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initializeProfile();
    setupEventListeners();
    loadUserData();
});

// Inicializar el perfil
function initializeProfile() {
    // Verificar si el usuario está logueado
    const userId = localStorage.getItem('id_usuario');
    const userName = localStorage.getItem('nombre');
    const userRole = localStorage.getItem('rol');
    
    if (!userId || !userName) {
        // Si no está logueado, redirigir al login
        Swal.fire({
            icon: 'warning',
            title: 'Sesión requerida',
            text: 'Debes iniciar sesión para acceder a tu perfil.',
            confirmButtonText: 'Ir al Login'
        }).then(() => {
            window.location.href = '../login/login.html';
        });
        return;
    }
    
    currentUser = {
        id: userId,
        name: userName,
        role: userRole
    };
    
    // Configurar navegación
    setupNavigation();
    
    // Cargar datos del usuario
    loadUserProfile();
}

// Configurar event listeners
function setupEventListeners() {
    // Navegación del sidebar
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            showSection(section);
        });
    });
    
    // Formulario de información personal
    document.getElementById('personalInfoForm').addEventListener('submit', function(e) {
        e.preventDefault();
        savePersonalInfo();
    });
    
    // Formulario de cambio de contraseña
    document.getElementById('changePasswordForm').addEventListener('submit', function(e) {
        e.preventDefault();
        changePassword();
    });
    
    // Filtro de compras
    document.getElementById('purchaseFilter').addEventListener('change', function() {
        filterPurchases(this.value);
    });
    
    // Configuraciones
    document.getElementById('emailNotifications').addEventListener('change', function() {
        saveSettings();
    });
    
    document.getElementById('purchaseReminders').addEventListener('change', function() {
        saveSettings();
    });
    
    document.getElementById('preferredPayment').addEventListener('change', function() {
        saveSettings();
    });
}

// Configurar navegación
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remover clase active de todos los enlaces
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Agregar clase active al enlace clickeado
            this.classList.add('active');
            
            // Mostrar la sección correspondiente
            const section = this.getAttribute('data-section');
            showSection(section);
        });
    });
}

// Mostrar sección específica
function showSection(sectionId) {
    // Ocultar todas las secciones
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Mostrar la sección seleccionada
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Cargar datos específicos de la sección
        switch(sectionId) {
            case 'personal-info':
                loadPersonalInfo();
                break;
            case 'purchase-history':
                loadPurchaseHistory();
                break;
            case 'educational-resources':
                loadEducationalResources();
                break;
            case 'settings':
                loadSettings();
                break;
            case 'security':
                loadSecurityInfo();
                break;
        }
    }
}

// Cargar datos del usuario
function loadUserData() {
    if (!currentUser) return;
    
    // Actualizar información en el sidebar
    document.getElementById('userName').textContent = currentUser.name;
    document.getElementById('userEmail').textContent = localStorage.getItem('email') || 'usuario@ejemplo.com';
    
    // Cargar estadísticas (simuladas por ahora)
    loadUserStats();
}

// Cargar estadísticas del usuario
function loadUserStats() {
    // Simular datos - en una implementación real, estos vendrían del servidor
    const stats = {
        totalCompras: 5,
        totalGastado: 750
    };
    
    document.getElementById('totalCompras').textContent = stats.totalCompras;
    document.getElementById('totalGastado').textContent = `Bs ${stats.totalGastado}`;
}

// Cargar perfil del usuario
function loadUserProfile() {
    // Simular datos del perfil - en implementación real, hacer petición al servidor
    const profileData = {
        fullName: currentUser.name,
        email: localStorage.getItem('email') || 'usuario@ejemplo.com',
        phone: localStorage.getItem('phone') || '',
        educationLevel: localStorage.getItem('educationLevel') || '',
        institution: localStorage.getItem('institution') || ''
    };
    
    // Llenar formulario
    document.getElementById('fullName').value = profileData.fullName;
    document.getElementById('email').value = profileData.email;
    document.getElementById('phone').value = profileData.phone;
    document.getElementById('educationLevel').value = profileData.educationLevel;
    document.getElementById('institution').value = profileData.institution;
}

// Cargar información personal
function loadPersonalInfo() {
    // Los datos ya están cargados en loadUserProfile
    console.log('Cargando información personal...');
}

// Toggle edición
function toggleEdit(section) {
    const form = document.getElementById(section + 'Form');
    const inputs = form.querySelectorAll('input, select');
    const actions = document.getElementById(section + 'Actions');
    const editBtn = document.querySelector('.edit-btn');
    
    if (isEditing) {
        // Cancelar edición
        inputs.forEach(input => {
            input.readOnly = true;
            input.disabled = true;
        });
        actions.style.display = 'none';
        editBtn.innerHTML = '<i class="fas fa-edit"></i> Editar';
        isEditing = false;
    } else {
        // Activar edición
        inputs.forEach(input => {
            input.readOnly = false;
            input.disabled = false;
        });
        actions.style.display = 'flex';
        editBtn.innerHTML = '<i class="fas fa-times"></i> Cancelar';
        isEditing = true;
    }
}

// Cancelar edición
function cancelEdit(section) {
    loadUserProfile(); // Recargar datos originales
    toggleEdit(section);
    Swal.fire({
        icon: 'info',
        title: 'Edición cancelada',
        text: 'Los cambios no se han guardado.',
        timer: 1500,
        showConfirmButton: false
    });
}

// Guardar información personal
function savePersonalInfo() {
    const formData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        educationLevel: document.getElementById('educationLevel').value,
        institution: document.getElementById('institution').value
    };
    
    // Validar datos
    if (!formData.fullName || !formData.email) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Nombre y email son obligatorios.'
        });
        return;
    }
    
    // Simular guardado - en implementación real, enviar al servidor
    Swal.fire({
        title: 'Guardando...',
        text: 'Actualizando tu información',
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });
    
    setTimeout(() => {
        // Guardar en localStorage (simulación)
        localStorage.setItem('phone', formData.phone);
        localStorage.setItem('educationLevel', formData.educationLevel);
        localStorage.setItem('institution', formData.institution);
        
        Swal.fire({
            icon: 'success',
            title: '¡Actualizado!',
            text: 'Tu información se ha guardado correctamente.',
            timer: 2000,
            showConfirmButton: false
        });
        
        toggleEdit('personal-info');
    }, 1500);
}

// Cargar historial de compras
function loadPurchaseHistory() {
    // Simular datos de compras
    const purchases = [
        {
            id: 1,
            date: '2024-01-15',
            items: ['Registro Pedagógico - Inicial', 'Plan de Desarrollo Curricular'],
            total: 300,
            status: 'Completado'
        },
        {
            id: 2,
            date: '2024-01-10',
            items: ['Actas de Compromiso'],
            total: 10,
            status: 'Completado'
        },
        {
            id: 3,
            date: '2024-01-05',
            items: ['Llenado de Centralizador'],
            total: 50,
            status: 'Completado'
        }
    ];
    
    updatePurchaseSummary(purchases);
    displayPurchases(purchases);
}

// Actualizar resumen de compras
function updatePurchaseSummary(purchases) {
    const totalPurchases = purchases.length;
    const totalSpent = purchases.reduce((sum, purchase) => sum + purchase.total, 0);
    const downloadsAvailable = purchases.length; // Simular descargas disponibles
    
    document.getElementById('totalPurchases').textContent = totalPurchases;
    document.getElementById('totalSpent').textContent = `Bs ${totalSpent.toFixed(2)}`;
    document.getElementById('downloadsAvailable').textContent = downloadsAvailable;
}

// Mostrar compras
function displayPurchases(purchases) {
    const container = document.getElementById('purchasesList');
    
    if (purchases.length === 0) {
        container.innerHTML = `
            <div class="no-purchases">
                <i class="fas fa-shopping-bag"></i>
                <h3>No tienes compras aún</h3>
                <p>Explora nuestros productos educativos</p>
                <a href="../index.html" class="btn btn-primary">Ver Productos</a>
            </div>
        `;
        return;
    }
    
    container.innerHTML = purchases.map(purchase => `
        <div class="purchase-item">
            <div class="purchase-header">
                <h3>Compra #${purchase.id}</h3>
                <span class="purchase-date">${formatDate(purchase.date)}</span>
            </div>
            <div class="purchase-items">
                <ul>
                    ${purchase.items.map(item => `<li>${item}</li>`).join('')}
                </ul>
            </div>
            <div class="purchase-footer">
                <span class="purchase-total">Total: Bs ${purchase.total}</span>
                <div class="purchase-actions">
                    <button class="btn btn-outline" onclick="downloadPurchase(${purchase.id})">
                        <i class="fas fa-download"></i> Descargar
                    </button>
                    <button class="btn btn-outline" onclick="viewPurchaseDetails(${purchase.id})">
                        <i class="fas fa-eye"></i> Ver Detalles
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Formatear fecha
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Filtrar compras
function filterPurchases(filter) {
    console.log('Filtrando compras por:', filter);
    // Implementar lógica de filtrado
}

// Descargar compra
function downloadPurchase(purchaseId) {
    Swal.fire({
        icon: 'success',
        title: 'Descarga iniciada',
        text: `Descargando compra #${purchaseId}...`,
        timer: 2000,
        showConfirmButton: false
    });
}

// Ver detalles de compra
function viewPurchaseDetails(purchaseId) {
    Swal.fire({
        title: `Detalles de Compra #${purchaseId}`,
        html: `
            <div style="text-align: left;">
                <p><strong>Fecha:</strong> 15 de enero de 2024</p>
                <p><strong>Estado:</strong> Completado</p>
                <p><strong>Productos:</strong></p>
                <ul>
                    <li>Registro Pedagógico - Inicial</li>
                    <li>Plan de Desarrollo Curricular</li>
                </ul>
                <p><strong>Total:</strong> Bs 300.00</p>
            </div>
        `,
        confirmButtonText: 'Cerrar'
    });
}

// Cargar recursos educativos
function loadEducationalResources() {
    console.log('Cargando recursos educativos...');
}

// Mostrar materiales gratuitos
function showFreeMaterials() {
    Swal.fire({
        title: 'Materiales Gratuitos',
        html: `
            <div style="text-align: left;">
                <h4>Recursos disponibles:</h4>
                <ul>
                    <li>📚 Guías pedagógicas básicas</li>
                    <li>📋 Formatos de registro</li>
                    <li>🎯 Planificaciones modelo</li>
                    <li>📊 Rúbricas de evaluación</li>
                </ul>
                <p>Estos materiales están disponibles en la sección de productos gratuitos.</p>
            </div>
        `,
        confirmButtonText: 'Entendido'
    });
}

// Cargar configuraciones
function loadSettings() {
    // Cargar configuraciones guardadas
    const settings = {
        emailNotifications: localStorage.getItem('emailNotifications') !== 'false',
        purchaseReminders: localStorage.getItem('purchaseReminders') !== 'false',
        preferredPayment: localStorage.getItem('preferredPayment') || 'yape'
    };
    
    document.getElementById('emailNotifications').checked = settings.emailNotifications;
    document.getElementById('purchaseReminders').checked = settings.purchaseReminders;
    document.getElementById('preferredPayment').value = settings.preferredPayment;
}

// Guardar configuraciones
function saveSettings() {
    const settings = {
        emailNotifications: document.getElementById('emailNotifications').checked,
        purchaseReminders: document.getElementById('purchaseReminders').checked,
        preferredPayment: document.getElementById('preferredPayment').value
    };
    
    // Guardar en localStorage
    localStorage.setItem('emailNotifications', settings.emailNotifications);
    localStorage.setItem('purchaseReminders', settings.purchaseReminders);
    localStorage.setItem('preferredPayment', settings.preferredPayment);
    
    Swal.fire({
        icon: 'success',
        title: 'Configuración guardada',
        text: 'Tus preferencias se han actualizado.',
        timer: 1500,
        showConfirmButton: false
    });
}

// Cargar información de seguridad
function loadSecurityInfo() {
    // Mostrar información de sesión
    const sessionStart = new Date().toLocaleString('es-ES');
    const lastActivity = new Date().toLocaleString('es-ES');
    
    document.getElementById('sessionStart').textContent = sessionStart;
    document.getElementById('lastActivity').textContent = lastActivity;
}

// Mostrar modal de cambio de contraseña
function showChangePasswordModal() {
    document.getElementById('changePasswordModal').style.display = 'block';
}

// Cerrar modal de cambio de contraseña
function closeChangePasswordModal() {
    document.getElementById('changePasswordModal').style.display = 'none';
    document.getElementById('changePasswordForm').reset();
}

// Cambiar contraseña
function changePassword() {
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmNewPassword').value;
    
    // Validaciones
    if (!currentPassword || !newPassword || !confirmPassword) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Todos los campos son obligatorios.'
        });
        return;
    }
    
    if (newPassword !== confirmPassword) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Las contraseñas no coinciden.'
        });
        return;
    }
    
    if (newPassword.length < 6) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'La nueva contraseña debe tener al menos 6 caracteres.'
        });
        return;
    }
    
    // Simular cambio de contraseña
    Swal.fire({
        title: 'Cambiando contraseña...',
        text: 'Por favor espera',
        allowOutsideClick: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });
    
    setTimeout(() => {
        Swal.fire({
            icon: 'success',
            title: '¡Contraseña cambiada!',
            text: 'Tu contraseña se ha actualizado correctamente.',
            timer: 2000,
            showConfirmButton: false
        });
        
        closeChangePasswordModal();
    }, 2000);
}

// Cambiar avatar
function changeAvatar() {
    Swal.fire({
        title: 'Cambiar Foto de Perfil',
        text: 'Esta funcionalidad estará disponible próximamente.',
        icon: 'info',
        confirmButtonText: 'Entendido'
    });
}

// Cerrar sesión
function logout() {
    Swal.fire({
        title: '¿Cerrar sesión?',
        text: '¿Estás seguro de que quieres cerrar tu sesión?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: 'Sí, cerrar sesión',
        cancelButtonText: 'Cancelar'
    }).then((result) => {
        if (result.isConfirmed) {
            // Limpiar localStorage
            localStorage.removeItem('id_usuario');
            localStorage.removeItem('nombre');
            localStorage.removeItem('rol');
            localStorage.removeItem('email');
            
            Swal.fire({
                icon: 'success',
                title: 'Sesión cerrada',
                text: 'Has cerrado tu sesión correctamente.',
                timer: 1500,
                showConfirmButton: false
            }).then(() => {
                window.location.href = '../index.html';
            });
        }
    });
}

// Cerrar modal al hacer clic fuera
window.onclick = function(event) {
    const modal = document.getElementById('changePasswordModal');
    if (event.target === modal) {
        closeChangePasswordModal();
    }
}
