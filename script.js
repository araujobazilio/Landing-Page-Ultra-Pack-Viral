// ========================================
// ULTRA PACK VIRAL - JavaScript
// ========================================

// Criar partículas de fundo
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (15 + Math.random() * 10) + 's';
        
        // Cores variadas
        const colors = ['#8B5CF6', '#06B6D4', '#F472B6', '#22D3EE'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        particle.style.width = (2 + Math.random() * 4) + 'px';
        particle.style.height = particle.style.width;
        
        particlesContainer.appendChild(particle);
    }
}

// Cookie Banner
function acceptCookies() {
    const banner = document.getElementById('cookieBanner');
    banner.classList.add('hidden');
    localStorage.setItem('cookiesAccepted', 'true');
}

// Verificar se cookies já foram aceitos
function checkCookies() {
    if (localStorage.getItem('cookiesAccepted')) {
        const banner = document.getElementById('cookieBanner');
        if (banner) {
            banner.classList.add('hidden');
        }
    }
}

// Animação de entrada suave para elementos
function animateOnScroll() {
    const elements = document.querySelectorAll('.feature-card, .content-card, .bonus-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Efeito parallax suave no hero
function initParallax() {
    const hero = document.querySelector('.hero');
    const heroGlow = document.querySelector('.hero-glow');
    
    if (hero && heroGlow) {
        window.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            heroGlow.style.transform = `translate(${x}px, ${y}px)`;
        });
    }
}

// Efeito de hover nos cards com glow seguindo o mouse
function initCardGlow() {
    const cards = document.querySelectorAll('.content-card, .feature-card, .bonus-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

// Contador animado para números (se necessário)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Smooth scroll para links internos
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Adicionar efeito de brilho no botão CTA
function initCTAEffect() {
    const ctaButtons = document.querySelectorAll('.cta-button');
    
    ctaButtons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'translateY(-3px) scale(1.02)';
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Lazy loading para imagens
function initLazyLoad() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    checkCookies();
    animateOnScroll();
    initParallax();
    initCardGlow();
    initSmoothScroll();
    initCTAEffect();
    initLazyLoad();
    
    console.log('🚀 Ultra Pack Viral - Landing Page Loaded');
});

// Prevenir zoom em mobile ao dar double tap nos botões
document.addEventListener('touchend', (e) => {
    if (e.target.classList.contains('cta-button')) {
        e.preventDefault();
        e.target.click();
    }
}, { passive: false });
