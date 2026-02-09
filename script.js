// Navegación responsive
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Tabs para gestión de incidentes y problemas
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remover clase active de todos los botones y contenidos
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        // Agregar clase active al botón clickeado
        btn.classList.add('active');
        
        // Mostrar el contenido correspondiente
        const tabId = btn.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// Acordeón para gestión de capacidad, disponibilidad y continuidad
const accordionBtns = document.querySelectorAll('.accordion-btn');

accordionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Alternar clase active en el botón
        btn.classList.toggle('active');
        
        // Obtener el contenido correspondiente
        const content = btn.nextElementSibling;
        
        // Alternar la visualización del contenido
        if (content.style.maxHeight) {
            content.style.maxHeight = null;
            content.classList.remove('active');
        } else {
            content.style.maxHeight = content.scrollHeight + "px";
            content.classList.add('active');
        }
        
        // Cerrar los otros acordeones
        accordionBtns.forEach(otherBtn => {
            if (otherBtn !== btn) {
                otherBtn.classList.remove('active');
                const otherContent = otherBtn.nextElementSibling;
                otherContent.style.maxHeight = null;
                otherContent.classList.remove('active');
            }
        });
    });
});

// Botón para volver arriba
const backToTopBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.style.display = 'flex';
    } else {
        backToTopBtn.style.display = 'none';
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Efecto de scroll suave para todos los enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Animación para elementos al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observar elementos para animaciones
document.querySelectorAll('.team-member, .feature-item, .insight-card, .benefit-item').forEach(el => {
    observer.observe(el);
});

// Cambiar estilo de navegación al hacer scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        navbar.style.padding = '0.5rem 0';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        navbar.style.padding = '1rem 0';
    }
});

// Inicializar el primer tab como activo
if (tabBtns.length > 0) {
    tabBtns[0].click();
}

// Inicializar el primer acordeón como abierto
if (accordionBtns.length > 0) {
    accordionBtns[0].click();
}

// Añadir año actual al footer
document.addEventListener('DOMContentLoaded', () => {
    const currentYear = new Date().getFullYear();
    const yearElement = document.querySelector('.footer-bottom p');
    if (yearElement) {
        yearElement.innerHTML = yearElement.innerHTML.replace('2024', currentYear);
    }
    
    // Añadir etiquetas de datos para tabla responsive
    const comparisonCells = document.querySelectorAll('.comparison-cell');
    const headers = ['Aspecto', 'Gestión de Incidentes', 'Gestión de Problemas'];
    
    comparisonCells.forEach((cell, index) => {
        const rowIndex = Math.floor(index / 3);
        const colIndex = index % 3;
        
        if (rowIndex > 0 && colIndex < headers.length) {
            cell.setAttribute('data-label', headers[colIndex]);
        }
    });
});

// Efecto de carga para elementos
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Animar elementos con delay
    const animateElements = document.querySelectorAll('.team-member, .feature-item');
    animateElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.1}s`;
    });
});