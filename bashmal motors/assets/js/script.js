/**
 * Bashmal Motors - Main Script
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initSlider();
    initScrollEffects();
});

/**
 * Mobile Navigation Toggle
 */
function initNavigation() {
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const links = document.querySelectorAll('.nav-links a');

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = navToggle.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = navToggle.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
            
            // Update active state
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

/**
 * Featured Cars Slider
 */
function initSlider() {
    const slider = document.getElementById('carSlider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (!slider) return;

    let scrollAmount = 0;
    const scrollStep = () => {
        const card = slider.querySelector('.car-card');
        return card ? card.offsetWidth + 30 : 300;
    };

    nextBtn.addEventListener('click', () => {
        const maxScroll = slider.scrollWidth - slider.clientWidth;
        if (scrollAmount < maxScroll) {
            scrollAmount += scrollStep();
            if (scrollAmount > maxScroll) scrollAmount = maxScroll;
            slider.style.transform = `translateX(-${scrollAmount}px)`;
        } else {
            // Loop back to start
            scrollAmount = 0;
            slider.style.transform = `translateX(0)`;
        }
    });

    prevBtn.addEventListener('click', () => {
        if (scrollAmount > 0) {
            scrollAmount -= scrollStep();
            if (scrollAmount < 0) scrollAmount = 0;
            slider.style.transform = `translateX(-${scrollAmount}px)`;
        } else {
            // Go to end
            scrollAmount = slider.scrollWidth - slider.clientWidth;
            slider.style.transform = `translateX(-${scrollAmount}px)`;
        }
    });

    // Handle window resize to reset slider position
    window.addEventListener('resize', () => {
        scrollAmount = 0;
        slider.style.transform = `translateX(0)`;
    });
}

/**
 * Smooth Scrolling & Header Effects
 */
function initScrollEffects() {
    const header = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '10px 0';
            header.style.background = 'rgba(10, 10, 10, 0.95)';
        } else {
            header.style.padding = '20px 0';
            header.style.background = 'rgba(10, 10, 10, 0.8)';
        }
    });

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply to sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0.9'; // Subtle entry
        section.style.transition = 'all 0.8s ease-out';
    });
}