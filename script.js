// Función para verificar la sesión
function checkSession() {
    // No hacemos verificación real, permitimos el acceso a la página principal
    // La autenticación se manejaría en el servidor, aquí solo mostramos contenido
    return true;
}

// Función para cerrar sesión
function logout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        window.location.href = 'index.html';
    }
}

// Código para pagina.html
const currentPage = window.location.pathname.split('/').pop().toLowerCase();
if (currentPage.includes('pagina.html')) {
    // Si estamos en pagina.html, simplemente cargamos todas las funcionalidades
    document.addEventListener('DOMContentLoaded', function() {
        // Función para crear partículas flotantes aleatorias
        function createFloatingParticles() {
            setInterval(() => {
                const particle = document.createElement('div');
                particle.classList.add('floating-particle');

                // Posición aleatoria en el ancho de la pantalla
                const posX = Math.random() * window.innerWidth;

                particle.style.left = posX + 'px';
                particle.style.top = '100vh'; // Comienza desde la parte inferior

                // Tamaño aleatorio
                const size = Math.random() * 5 + 2;
                particle.style.width = size + 'px';
                particle.style.height = size + 'px';

                // Color aleatorio basado en el color primario
                const colors = ['#e91e63', '#ff4081', '#9c27b0', '#ff9a9e', '#d4a5ff'];
                const color = colors[Math.floor(Math.random() * colors.length)];
                particle.style.background = color;

                document.body.appendChild(particle);

                // Remover la partícula después de la animación
                setTimeout(() => {
                    particle.remove();
                }, 15000);
            }, 500); // Crear una partícula cada 500ms
        }

        // Función para crear corazones flotantes al hacer clic
        document.addEventListener('click', function(e) {
            createFloatingHeart(e.clientX, e.clientY);
        });

        // Función para crear un corazón flotante
        function createFloatingHeart(x, y) {
            const heart = document.createElement('div');
            heart.classList.add('floating-heart');
            heart.innerHTML = '<i class="fas fa-heart"></i>';
            heart.style.left = (x - 12) + 'px';
            heart.style.top = (y - 12) + 'px';
            document.body.appendChild(heart);

            // Remover el corazón después de la animación
            setTimeout(() => {
                heart.remove();
            }, 5000);
        }

        // Efecto de fade-in en las secciones al hacer scroll
        const observerOptions = {
            threshold: 0.1
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);

        // Observar secciones
        document.querySelectorAll('.section').forEach(section => {
            observer.observe(section);
        });

        // Efecto en galería
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach(item => {
            item.addEventListener('click', function() {
                const imgSrc = this.querySelector('img').src;
                document.getElementById('modalImage').src = imgSrc;
                const modal = new bootstrap.Modal(document.getElementById('imageModal'));
                modal.show();
            });
        });

        // Smooth scrolling para enlaces de navegación
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();

                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);

                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            });
        });

        // Iniciar partículas flotantes
        createFloatingParticles();
    });
}

// Código para index.html
const currentPageIndex = window.location.pathname.split('/').pop().toLowerCase();
if (currentPageIndex.includes('index.html')) {
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const username = document.getElementById('username').value.trim().toUpperCase();
        const password = document.getElementById('password').value;

        // Validar credenciales
        if ((username === 'JOEL' && password === 'HB1210') || 
            (username === 'EVELIN' && password === 'HB1210')) {
            
            // Mostrar efecto de celebración
            celebrateLogin();

            // Redirigir a pagina.html después de un breve delay
            setTimeout(function() {
                window.location.href = 'pagina.html';
            }, 1500);
        } else {
            // Mostrar mensaje de error
            document.getElementById('errorMessage').style.display = 'block';

            // Agregar animación de shake al contenedor de login
            const loginContainer = document.querySelector('.login-container');
            loginContainer.classList.add('shake');

            // Remover la clase después de la animación
            setTimeout(function() {
                loginContainer.classList.remove('shake');
            }, 500);

            // Ocultar mensaje después de 3 segundos
            setTimeout(function() {
                document.getElementById('errorMessage').style.display = 'none';
            }, 3000);
        }
    });

    // Toggle password visibility
    document.getElementById('togglePassword').addEventListener('click', function() {
        const passwordInput = document.getElementById('password');
        const icon = this.querySelector('i');

        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            icon.classList.remove('fa-eye');
            icon.classList.add('fa-eye-slash');
        } else {
            passwordInput.type = 'password';
            icon.classList.remove('fa-eye-slash');
            icon.classList.add('fa-eye');
        }
    });

    // Create particles dynamically
    function createParticles() {
        const particlesContainer = document.getElementById('particles');
        
        // Create floating particles
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.classList.add('particle');
            
            // Random properties
            const size = Math.random() * 5 + 2;
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const color = `hsl(${Math.random() * 360}, 70%, 80%)`;
            const animationDuration = Math.random() * 20 + 10;
            const animationDelay = Math.random() * 5;
            
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            particle.style.left = `${posX}%`;
            particle.style.top = `${posY}%`;
            particle.style.background = color;
            particle.style.animationDuration = `${animationDuration}s`;
            particle.style.animationDelay = `${animationDelay}s`;
            
            particlesContainer.appendChild(particle);
        }
        
        // Create sparkles
        for (let i = 0; i < 20; i++) {
            const sparkle = document.createElement('div');
            sparkle.classList.add('sparkle');
            
            // Random properties
            const posX = Math.random() * 100;
            const posY = Math.random() * 100;
            const animationDuration = Math.random() * 3 + 2;
            const animationDelay = Math.random() * 5;
            
            sparkle.style.left = `${posX}%`;
            sparkle.style.top = `${posY}%`;
            sparkle.style.animationDuration = `${animationDuration}s`;
            sparkle.style.animationDelay = `${animationDelay}s`;
            
            particlesContainer.appendChild(sparkle);
        }
    }

    // Celebration effect on successful login
    function celebrateLogin() {
        // Create celebration elements
        const celebration = document.createElement('div');
        celebration.className = 'celebration';
        celebration.innerHTML = `
            <div class="confetti"></div>
            <div class="confetti"></div>
            <div class="confetti"></div>
            <div class="confetti"></div>
            <div class="confetti"></div>
        `;
        document.body.appendChild(celebration);
        
        // Remove after animation
        setTimeout(() => {
            document.body.removeChild(celebration);
        }, 1500);
    }

    // Initialize particles when page loads
    window.addEventListener('load', createParticles);
}