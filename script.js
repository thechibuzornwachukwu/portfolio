// ===================================
// Mobile Navigation
// ===================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when clicking on a nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ===================================
// Navbar Scroll Effect
// ===================================
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        navbar.style.boxShadow = 'none';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    }

    lastScroll = currentScroll;
});

// ===================================
// Smooth Scrolling for Anchor Links
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// Intersection Observer for Scroll Animations
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all sections
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    observer.observe(section);
});

// ===================================
// Contact Form Handling
// ===================================
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Create success notification
    showNotification('Message sent successfully! (Demo mode - form not actually submitted)');

    // Reset form
    contactForm.reset();

    // Here you would typically send the form data to a server
    console.log('Form submitted:', { name, email, subject, message });
});

// ===================================
// Notification System
// ===================================
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #b8860b 0%, #d4a574 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 1001;
        animation: slideInRight 0.5s ease, fadeOut 0.5s ease 4.5s;
        max-width: 400px;
        font-weight: 600;
    `;
    notification.textContent = message;

    // Add animation keyframes if not already added
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes fadeOut {
                from {
                    opacity: 1;
                }
                to {
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    // Remove notification after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            document.body.removeChild(notification);
        }
    }, 5000);
}

// ===================================
// Active Navigation Link on Scroll
// ===================================
const sectionsList = document.querySelectorAll('section[id]');

function highlightNavigation() {
    const scrollY = window.pageYOffset;

    sectionsList.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 120;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.style.color = '#d1d5db');
            navLink.style.color = '#d4a574';
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ===================================
// Card Hover Effects Enhancement
// ===================================
const cards = document.querySelectorAll('.service-card, .project-card, .testimonial-card, .stat-card');

cards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ===================================
// Initialize on Page Load
// ===================================
window.addEventListener('load', () => {
    // Make first section visible immediately
    if (sections.length > 0) {
        sections[0].classList.add('visible');
    }

    // Trigger initial scroll event
    highlightNavigation();

    // Console message
    console.log(
        '%c👋 Welcome to my portfolio!',
        'font-size: 20px; font-weight: bold; color: #d4a574;'
    );
    console.log(
        '%cInterested in working together? Get in touch!',
        'font-size: 14px; color: #14532d;'
    );
});

// ===================================
// Performance Optimization: Debounce
// ===================================
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll events
window.addEventListener('scroll', debounce(highlightNavigation, 20));

// ===================================
// Lazy Loading for Images (when added)
// ===================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            }
        });
    });

    const lazyImages = document.querySelectorAll('img.lazy');
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ===================================
// Professional Image Hover Effect
// ===================================
const profileImage = document.querySelector('.profile-image');
if (profileImage) {
    profileImage.addEventListener('mouseenter', () => {
        profileImage.style.filter = 'grayscale(0%)';
        profileImage.style.transform = 'scale(1.02)';
    });

    profileImage.addEventListener('mouseleave', () => {
        profileImage.style.filter = 'grayscale(30%)';
        profileImage.style.transform = 'scale(1)';
    });
}

// ===================================
// Project Overlay Interactions
// ===================================
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    const overlay = card.querySelector('.project-overlay');
    const viewButton = card.querySelector('.project-view');

    if (overlay && viewButton) {
        card.addEventListener('mouseenter', () => {
            overlay.style.opacity = '1';
            viewButton.style.transform = 'translateY(0)';
        });

        card.addEventListener('mouseleave', () => {
            overlay.style.opacity = '0';
            viewButton.style.transform = 'translateY(20px)';
        });
    }
});

// ===================================
// Service Link Arrow Animation
// ===================================
const serviceLinks = document.querySelectorAll('.service-link');

serviceLinks.forEach(link => {
    link.addEventListener('mouseenter', function() {
        const arrow = this.querySelector('svg');
        if (arrow) {
            arrow.style.transform = 'translateX(4px)';
            arrow.style.transition = 'transform 0.2s ease';
        }
    });

    link.addEventListener('mouseleave', function() {
        const arrow = this.querySelector('svg');
        if (arrow) {
            arrow.style.transform = 'translateX(0)';
        }
    });
});

// ===================================
// Form Input Focus Effects
// ===================================
const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.borderColor = '#d4a574';
        this.style.background = 'white';
    });

    input.addEventListener('blur', function() {
        if (!this.value) {
            this.style.borderColor = '#e5e7eb';
            this.style.background = '#f9fafb';
        }
    });
});

// ===================================
// Stats Counter Animation (Optional)
// ===================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 16);
}

// Trigger counter animation when stats section is visible
const statsSection = document.querySelector('.stats-grid');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = statsSection.querySelectorAll('.stat-card h3');
                statNumbers.forEach(stat => {
                    const text = stat.textContent.replace('+', '');
                    const number = parseInt(text);
                    if (!isNaN(number) && !stat.classList.contains('animated')) {
                        stat.classList.add('animated');
                        animateCounter(stat, number);
                    }
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
}

// ===================================
// Prevent Default on Demo Links
// ===================================
const demoLinks = document.querySelectorAll('a[href="#"]');
demoLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Only prevent default if it's not a form submit
        if (!link.closest('form')) {
            e.preventDefault();
        }
    });
});

// ===================================
// Testimonials Slider
// ===================================
let currentSlide = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('testimonial-prev');
const nextBtn = document.getElementById('testimonial-next');

function showSlide(n) {
    // Remove active class from all cards and dots
    testimonialCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Wrap around if needed
    if (n >= testimonialCards.length) {
        currentSlide = 0;
    } else if (n < 0) {
        currentSlide = testimonialCards.length - 1;
    } else {
        currentSlide = n;
    }

    // Add active class to current slide
    testimonialCards[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

// Event listeners for buttons
if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);
}

// Event listeners for dots
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index);
    });
});

// Auto-advance slider every 5 seconds
let autoSlide = setInterval(nextSlide, 5000);

// Pause auto-slide on hover
const sliderContainer = document.querySelector('.testimonials-slider-container');
if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', () => {
        clearInterval(autoSlide);
    });

    sliderContainer.addEventListener('mouseleave', () => {
        autoSlide = setInterval(nextSlide, 5000);
    });
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});
