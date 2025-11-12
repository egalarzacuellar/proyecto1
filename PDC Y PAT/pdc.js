// ==============================
//   CONFIGURACIÓN INICIAL
// ==============================
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeScrollEffects();
    initializeInteractiveElements();
    initializeFormValidation();
});

// ==============================
//   ANIMACIONES DE ENTRADA
// ==============================
function initializeAnimations() {
    // Animación de entrada para el header
    const header = document.querySelector('.header');
    if (header) {
        header.style.opacity = '0';
        header.style.transform = 'translateY(-30px)';
        
        setTimeout(() => {
            header.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            header.style.opacity = '1';
            header.style.transform = 'translateY(0)';
        }, 100);
    }

    // Animación de entrada para la sección de bienvenida
    const welcomeSection = document.querySelector('.welcome-section');
    if (welcomeSection) {
        welcomeSection.style.opacity = '0';
        welcomeSection.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            welcomeSection.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            welcomeSection.style.opacity = '1';
            welcomeSection.style.transform = 'translateY(0)';
        }, 300);
    }
}

// ==============================
//   EFECTOS DE SCROLL
// ==============================
function initializeScrollEffects() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Efecto de aparición escalonada para las tarjetas
                if (entry.target.classList.contains('book-card')) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            }
        });
    }, observerOptions);

    // Observar elementos
    const bookCards = document.querySelectorAll('.book-card');
    const footerSections = document.querySelectorAll('.footer-section');
    
    // Asegurar que las tarjetas sean visibles desde el inicio
    bookCards.forEach(card => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
        card.classList.add('visible');
    });
    
    footerSections.forEach(section => observer.observe(section));
}

// ==============================
//   ELEMENTOS INTERACTIVOS
// ==============================
function initializeInteractiveElements() {
    // Efectos hover para las tarjetas de libros
    const bookCards = document.querySelectorAll('.book-card');
    
    bookCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 12px 40px rgba(0,0,0,0.2)';
            
            // Efecto de brillo
            const glow = document.createElement('div');
            glow.className = 'card-glow';
            glow.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: linear-gradient(45deg, transparent, rgba(52, 152, 219, 0.1), transparent);
                pointer-events: none;
                border-radius: 12px;
                animation: glow 1.5s ease-in-out infinite alternate;
            `;
            this.appendChild(glow);
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
            
            const glow = this.querySelector('.card-glow');
            if (glow) {
                glow.remove();
            }
        });

        // Efecto de click
        card.addEventListener('click', function() {
            this.style.transform = 'translateY(-4px) scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'translateY(-8px) scale(1.02)';
            }, 150);
        });
    });

    // Efectos para los botones
    const buttons = document.querySelectorAll('.btn-circular, .btn-submit');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });

        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });

        button.addEventListener('click', function() {
            this.style.transform = 'translateY(0) scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translateY(-2px) scale(1.05)';
            }, 100);
        });
    });

    // Efecto parallax suave para el header
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.header');
        if (header) {
            header.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });
}

// ==============================
//   VALIDACIÓN DE FORMULARIOS
// ==============================
function initializeFormValidation() {
    const commentForm = document.querySelector('.comment-form');
    const textarea = document.querySelector('textarea[name="comentario"]');
    const submitBtn = document.querySelector('.btn-submit');

    if (commentForm && textarea && submitBtn) {
        // Validación en tiempo real
        textarea.addEventListener('input', function() {
            const value = this.value.trim();
            const minLength = 10;
            
            if (value.length >= minLength) {
                this.style.borderColor = '#27ae60';
                submitBtn.style.background = 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)';
                submitBtn.disabled = false;
            } else {
                this.style.borderColor = 'rgba(255,255,255,0.2)';
                submitBtn.style.background = 'rgba(255,255,255,0.3)';
                submitBtn.disabled = true;
            }
        });

        // Envío del formulario
        commentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const textarea = this.querySelector('textarea[name="comentario"]');
            const comment = textarea.value.trim();
            
            if (comment.length < 10) {
                showNotification('Por favor, escribe un comentario más detallado (mínimo 10 caracteres)', 'warning');
                return;
            }

            // Simular envío
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;

            setTimeout(() => {
                showNotification('¡Comentario enviado exitosamente! Gracias por tu feedback.', 'success');
                textarea.value = '';
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Enviar comentario';
                submitBtn.disabled = false;
                submitBtn.style.background = 'rgba(255,255,255,0.3)';
            }, 2000);
        });
    }
}

// ==============================
//   SISTEMA DE NOTIFICACIONES
// ==============================
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;

    // Estilos de la notificación
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        transform: translateX(400px);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 350px;
        backdrop-filter: blur(10px);
    `;

    // Agregar al DOM
    document.body.appendChild(notification);

    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Auto-remover después de 4 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        warning: 'exclamation-triangle',
        error: 'times-circle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        success: 'linear-gradient(135deg, #27ae60, #2ecc71)',
        warning: 'linear-gradient(135deg, #f39c12, #e67e22)',
        error: 'linear-gradient(135deg, #e74c3c, #c0392b)',
        info: 'linear-gradient(135deg, #3498db, #2980b9)'
    };
    return colors[type] || colors.info;
}

// ==============================
//   EFECTOS ADICIONALES
// ==============================

// Efecto de partículas en el header
function createParticles() {
    const header = document.querySelector('.header');
    if (!header) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: 4px;
            height: 4px;
            background: rgba(255,255,255,0.3);
            border-radius: 50%;
            pointer-events: none;
            animation: float ${3 + Math.random() * 4}s ease-in-out infinite;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
        `;
        header.appendChild(particle);
    }
}

// Inicializar partículas después de cargar
setTimeout(createParticles, 1000);

// ==============================
//   OPTIMIZACIÓN DE RENDIMIENTO
// ==============================

// Throttle para eventos de scroll
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Aplicar throttle a eventos de scroll
window.addEventListener('scroll', throttle(function() {
    // Efectos de scroll optimizados
}, 16)); // ~60fps

// ==============================
//   ACCESIBILIDAD
// ==============================

// Navegación por teclado
document.addEventListener('keydown', function(e) {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// ==============================
//   FUNCIONALIDADES LEGACY (MANTENER COMPATIBILIDAD)
// ==============================

// Mantener la funcionalidad original del carrito si existe
const bookList = document.getElementById('book-list');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');

let cart = [];

if (bookList) {
    bookList.addEventListener('click', (event) => {
        if (event.target.classList.contains('add-to-cart')) {
            const bookTitle = event.target.dataset.bookTitle;
            addToCart(bookTitle);
        }
    });
}

function addToCart(bookTitle) {
    cart.push(bookTitle);
    updateCart();
}

function updateCart() {
    if (cartItems) {
        cartItems.innerHTML = '';
        let total = 0;
        cart.forEach((book, index) => {
            const listItem = document.createElement('li');
            listItem.textContent = `${book} (Eliminar)`;
            listItem.addEventListener('click', () => {
                cart.splice(index, 1);
                updateCart();
            });
            cartItems.appendChild(listItem);
            total += 10;
        });
        if (cartTotal) {
            cartTotal.textContent = `Total: $${total}`;
        }
    }
}