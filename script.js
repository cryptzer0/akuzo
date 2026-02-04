// ========================================
// JAVASCRIPT - AKUZO ARTIST SITE
// ========================================

// === DOM Elements ===
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const hero3d = document.getElementById('hero3d');
const vinylCover = document.getElementById('vinylCover');
const videoCards = document.querySelectorAll('.video-card');

// === Navigation Scroll Effect ===
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add scrolled class for navbar styling
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// === Mobile Menu Toggle ===
navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// === Close mobile menu when clicking on links ===
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// === 3D Vinyl Parallax Effect ===
let mouseX = 0;
let mouseY = 0;
let vinylX = 0;
let vinylY = 0;

document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
});

function animateVinyl() {
    // Smooth interpolation for natural movement
    vinylX += (mouseX * 20 - vinylX) * 0.1;
    vinylY += (mouseY * 20 - vinylY) * 0.1;
    
    // Apply 3D transformation
    if (hero3d) {
        const vinylContainer = hero3d.querySelector('.vinyl-container');
        if (vinylContainer) {
            vinylContainer.style.transform = `
                perspective(1000px)
                rotateY(${vinylX}deg)
                rotateX(${-vinylY}deg)
                translateZ(0)
            `;
        }
    }
    
    requestAnimationFrame(animateVinyl);
}

animateVinyl();

// === Vinyl Click to Play Preview ===
if (vinylCover) {
    vinylCover.addEventListener('click', () => {
        window.open('https://open.spotify.com/artist/5eQjvrFFWHruLF1oUF8DiU', '_blank');
    });
}

// === Intersection Observer for Fade-in Animations ===
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections and key elements
const fadeElements = document.querySelectorAll('.section-title, .music-player, .video-card, .stat-item, .social-link, .about-text');
fadeElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// === Video Card Click to Open YouTube ===
videoCards.forEach(card => {
    card.addEventListener('click', () => {
        const videoId = card.dataset.videoId;
        if (videoId) {
            window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
        }
    });
});

// === Smooth Scroll for Navigation Links ===
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// === Ticker Animation Enhancement ===
// Clone ticker items for seamless loop
const ticker = document.getElementById('ticker');
if (ticker) {
    const tickerContent = ticker.innerHTML;
    ticker.innerHTML = tickerContent + tickerContent;
}

// === Easter Egg: Konami Code ===
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode.splice(-konamiSequence.length - 1, konamiCode.length - konamiSequence.length);
    
    if (konamiCode.join('').includes(konamiSequence.join(''))) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    document.body.style.animation = 'rainbow 5s linear infinite';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 5000);
}

// Add rainbow animation dynamically
const style = document.createElement('style');
style.innerHTML = `
    @keyframes rainbow {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(style);

// === Preload Images ===
window.addEventListener('load', () => {
    const images = document.querySelectorAll('img[loading="lazy"]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.src; // Trigger load
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// === Console Message ===
console.log('%c🎵 AKUZO 🎵', 'font-size: 24px; font-weight: bold; color: #dc143c;');
console.log('%coh man it was not supposed to be this way', 'font-size: 14px; font-style: italic; color: #666;');
console.log('%cWebsite by Antigravity AI', 'font-size: 12px; color: #0066ff;');
