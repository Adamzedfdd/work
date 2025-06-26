// ===== GLOBAL VARIABLES =====
let scene, camera, renderer, globe, particles;
let currentStoryIndex = 0;
let formCurrentStep = 1;
let isScrolling = false;
let mouseX = 0, mouseY = 0;
let customCursor;

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializePreloader();
    initializeCustomCursor();
    initializeNavigation();
    initializeScrollEffects();
    initializeAnimations();
    initializeThreeJS();
    initializeParticles();
    initializeCarousel();
    initializeForm();
    initializeCounters();
    initializeModals();
    initializeBackToTop();
    
    // Remove preloader after everything is loaded
    setTimeout(() => {
        hidePreloader();
    }, 2000);
});

// ===== PRELOADER =====
function initializePreloader() {
    const preloader = document.getElementById('preloader');
    const progressBar = document.querySelector('.loading-progress');
    
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
        }
        progressBar.style.width = progress + '%';
    }, 100);
}

function hidePreloader() {
    const preloader = document.getElementById('preloader');
    preloader.style.opacity = '0';
    preloader.style.visibility = 'hidden';
    
    // Start main animations
    setTimeout(() => {
        startMainAnimations();
    }, 500);
}

function startMainAnimations() {
    // Animate hero elements
    gsap.timeline()
        .from('.hero-badge', { duration: 1, y: 50, opacity: 0, ease: 'power3.out' })
        .from('.title-line', { duration: 1, y: 100, opacity: 0, stagger: 0.2, ease: 'power3.out' }, '-=0.5')
        .from('.hero-subtitle', { duration: 1, y: 50, opacity: 0, ease: 'power3.out' }, '-=0.5')
        .from('.hero-stats .stat-item', { duration: 1, y: 50, opacity: 0, stagger: 0.1, ease: 'power3.out' }, '-=0.5')
        .from('.hero-cta .cta-primary, .hero-cta .cta-secondary', { duration: 1, y: 50, opacity: 0, stagger: 0.2, ease: 'power3.out' }, '-=0.5');
    
    // Start floating elements animation
    animateFloatingElements();
}

// ===== CUSTOM CURSOR =====
function initializeCustomCursor() {
    customCursor = {
        dot: document.querySelector('.cursor-dot'),
        trail: document.querySelector('.cursor-trail')
    };
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        customCursor.dot.style.left = mouseX + 'px';
        customCursor.dot.style.top = mouseY + 'px';
        
        setTimeout(() => {
            customCursor.trail.style.left = mouseX + 'px';
            customCursor.trail.style.top = mouseY + 'px';
        }, 100);
    });
    
    // Cursor interactions
    const interactiveElements = document.querySelectorAll('a, button, .service-card, .pricing-card, .team-member');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            customCursor.trail.style.transform = 'translate(-50%, -50%) scale(2)';
            customCursor.trail.style.borderColor = '#FFD700';
        });
        
        element.addEventListener('mouseleave', () => {
            customCursor.trail.style.transform = 'translate(-50%, -50%) scale(1)';
            customCursor.trail.style.borderColor = '#FFD700';
        });
    });
}

// ===== NAVIGATION =====
function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const progressBar = document.querySelector('.progress-bar');
    
    // Scroll effects
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress = (scrolled / maxScroll) * 100;
        
        // Update progress bar
        progressBar.style.width = scrollProgress + '%';
        
        // Navbar background
        if (scrolled > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active nav link
        updateActiveNavLink();
    });
    
    // Mobile menu toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
            
            // Close mobile menu
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
}

// ===== SCROLL EFFECTS =====
function initializeScrollEffects() {
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                
                // Trigger specific animations
                if (entry.target.classList.contains('number-card')) {
                    animateCounter(entry.target);
                }
                
                if (entry.target.classList.contains('service-card')) {
                    animateServiceCard(entry.target);
                }
                
                if (entry.target.classList.contains('pricing-card')) {
                    animatePricingCard(entry.target);
                }
            }
        });
    }, observerOptions);
    
    // Observe elements
    const animatedElements = document.querySelectorAll('.number-card, .service-card, .pricing-card, .team-member, .process-step, .contact-card');
    animatedElements.forEach(el => observer.observe(el));
    
    // Parallax effects
    window.addEventListener('scroll', () => {
        if (!isScrolling) {
            requestAnimationFrame(updateParallax);
            isScrolling = true;
        }
    });
}

function updateParallax() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.floating-element');
    
    parallaxElements.forEach((element, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px) rotate(${scrolled * 0.1}deg)`;
    });
    
    isScrolling = false;
}

// ===== ANIMATIONS =====
function initializeAnimations() {
    // GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);
    
    // Section animations
    gsap.utils.toArray('section').forEach(section => {
        gsap.from(section.children, {
            duration: 1,
            y: 100,
            opacity: 0,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                end: 'bottom 20%',
                toggleActions: 'play none none reverse'
            }
        });
    });
    
    // Text animations
    const textElements = document.querySelectorAll('.section-title, .section-subtitle');
    textElements.forEach(element => {
        gsap.from(element, {
            duration: 1,
            y: 50,
            opacity: 0,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 90%'
            }
        });
    });
}

function animateFloatingElements() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    floatingElements.forEach((element, index) => {
        gsap.to(element, {
            duration: 6 + (index * 0.5),
            y: -20,
            rotation: 360,
            repeat: -1,
            yoyo: true,
            ease: 'power2.inOut',
            delay: index * 0.5
        });
    });
}

function animateServiceCard(card) {
    gsap.timeline()
        .from(card, { duration: 0.8, y: 50, opacity: 0, ease: 'power3.out' })
        .from(card.querySelector('.service-icon'), { duration: 0.5, scale: 0, rotation: 180, ease: 'back.out(1.7)' }, '-=0.3')
        .from(card.querySelectorAll('.service-title, .service-description, .feature-tag'), { 
            duration: 0.5, 
            y: 20, 
            opacity: 0, 
            stagger: 0.1, 
            ease: 'power2.out' 
        }, '-=0.3');
}

function animatePricingCard(card) {
    gsap.timeline()
        .from(card, { duration: 0.8, y: 50, opacity: 0, ease: 'power3.out' })
        .from(card.querySelector('.pricing-icon'), { duration: 0.5, scale: 0, rotation: 360, ease: 'back.out(1.7)' }, '-=0.3')
        .from(card.querySelectorAll('.pricing-title, .pricing-price, .pricing-features li'), { 
            duration: 0.5, 
            x: -20, 
            opacity: 0, 
            stagger: 0.05, 
            ease: 'power2.out' 
        }, '-=0.3');
}

// ===== THREE.JS GLOBE =====
function initializeThreeJS() {
    const globeContainer = document.querySelector('.globe-container');
    if (!globeContainer) return;
    
    // Scene setup
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(600, 600);
    renderer.setClearColor(0x000000, 0);
    globeContainer.appendChild(renderer.domElement);
    
    // Create globe
    const geometry = new THREE.SphereGeometry(2, 64, 64);
    const material = new THREE.MeshBasicMaterial({
        color: 0xFFD700,
        wireframe: true,
        transparent: true,
        opacity: 0.3
    });
    globe = new THREE.Mesh(geometry, material);
    scene.add(globe);
    
    // Add points for universities
    const pointsGeometry = new THREE.BufferGeometry();
    const pointsCount = 50;
    const positions = new Float32Array(pointsCount * 3);
    
    for (let i = 0; i < pointsCount; i++) {
        const phi = Math.acos(-1 + (2 * i) / pointsCount);
        const theta = Math.sqrt(pointsCount * Math.PI) * phi;
        
        positions[i * 3] = 2.1 * Math.cos(theta) * Math.sin(phi);
        positions[i * 3 + 1] = 2.1 * Math.sin(theta) * Math.sin(phi);
        positions[i * 3 + 2] = 2.1 * Math.cos(phi);
    }
    
    pointsGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const pointsMaterial = new THREE.PointsMaterial({
        color: 0xFFD700,
        size: 0.1,
        transparent: true,
        opacity: 0.8
    });
    
    const points = new THREE.Points(pointsGeometry, pointsMaterial);
    scene.add(points);
    
    camera.position.z = 5;
    
    // Animation loop
    function animateGlobe() {
        requestAnimationFrame(animateGlobe);
        
        globe.rotation.y += 0.005;
        points.rotation.y += 0.005;
        
        renderer.render(scene, camera);
    }
    
    animateGlobe();
    
    // Mouse interaction
    globeContainer.addEventListener('mousemove', (event) => {
        const rect = globeContainer.getBoundingClientRect();
        const mouseX = (event.clientX - rect.left) / rect.width * 2 - 1;
        const mouseY = -(event.clientY - rect.top) / rect.height * 2 + 1;
        
        globe.rotation.x = mouseY * 0.2;
        globe.rotation.y += mouseX * 0.01;
    });
}

// ===== PARTICLES =====
function initializeParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#FFD700'
                },
                shape: {
                    type: 'circle'
                },
                opacity: {
                    value: 0.5,
                    random: false,
                    anim: {
                        enable: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#FFD700',
                    opacity: 0.4,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 6,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: false
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'repulse'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 400,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    bubble: {
                        distance: 400,
                        size: 40,
                        duration: 2,
                        opacity: 8,
                        speed: 3
                    },
                    repulse: {
                        distance: 200,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    },
                    remove: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });
    }
}

// ===== COUNTERS =====
function initializeCounters() {
    const counters = document.querySelectorAll('.number-value');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count') || counter.textContent);
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        // Store the animation function
        counter.animateCounter = updateCounter;
    });
}

function animateCounter(card) {
    const counter = card.querySelector('.number-value');
    if (counter && counter.animateCounter) {
        counter.animateCounter();
    }
}

// ===== CAROUSEL =====
function initializeCarousel() {
    const stories = document.querySelectorAll('.story-card');
    const prevBtn = document.querySelector('.carousel-prev');
    const nextBtn = document.querySelector('.carousel-next');
    const indicators = document.querySelectorAll('.indicator');
    
    if (stories.length === 0) return;
    
    function updateCarousel() {
        stories.forEach((story, index) => {
            story.classList.remove('active', 'prev', 'next');
            
            if (index === currentStoryIndex) {
                story.classList.add('active');
            } else if (index === (currentStoryIndex - 1 + stories.length) % stories.length) {
                story.classList.add('prev');
            } else if (index === (currentStoryIndex + 1) % stories.length) {
                story.classList.add('next');
            }
        });
        
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentStoryIndex);
        });
    }
    
    function nextStory() {
        currentStoryIndex = (currentStoryIndex + 1) % stories.length;
        updateCarousel();
    }
    
    function prevStory() {
        currentStoryIndex = (currentStoryIndex - 1 + stories.length) % stories.length;
        updateCarousel();
    }
    
    // Event listeners
    if (nextBtn) nextBtn.addEventListener('click', nextStory);
    if (prevBtn) prevBtn.addEventListener('click', prevStory);
    
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentStoryIndex = index;
            updateCarousel();
        });
    });
    
    // Auto-play
    setInterval(nextStory, 5000);
    
    // Initialize
    updateCarousel();
}

// ===== FORM =====
function initializeForm() {
    const form = document.getElementById('contact-form');
    const steps = document.querySelectorAll('.form-step');
    const nextBtns = document.querySelectorAll('.form-next');
    const prevBtns = document.querySelectorAll('.form-prev');
    const submitBtn = document.querySelector('.form-submit');
    const progressSteps = document.querySelectorAll('.progress-step');
    
    if (!form) return;
    
    function updateFormProgress() {
        progressSteps.forEach((step, index) => {
            step.classList.toggle('active', index < formCurrentStep);
        });
        
        steps.forEach((step, index) => {
            step.classList.toggle('active', index === formCurrentStep - 1);
        });
    }
    
    function validateStep(stepNumber) {
        const currentStep = document.querySelector(`.form-step:nth-child(${stepNumber})`);
        const inputs = currentStep.querySelectorAll('input[required], select[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            const errorElement = input.parentNode.querySelector('.form-error');
            
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ff6b6b';
                if (errorElement) {
                    errorElement.textContent = 'Ce champ est requis';
                }
            } else {
                input.style.borderColor = '#FFD700';
                if (errorElement) {
                    errorElement.textContent = '';
                }
                
                // Email validation
                if (input.type === 'email' && !isValidEmail(input.value)) {
                    isValid = false;
                    input.style.borderColor = '#ff6b6b';
                    if (errorElement) {
                        errorElement.textContent = 'Veuillez entrer une adresse email valide';
                    }
                }
                
                // Phone validation
                if (input.type === 'tel' && !isValidPhone(input.value)) {
                    isValid = false;
                    input.style.borderColor = '#ff6b6b';
                    if (errorElement) {
                        errorElement.textContent = 'Veuillez entrer un numéro de téléphone valide';
                    }
                }
            }
        });
        
        return isValid;
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function isValidPhone(phone) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        return phoneRegex.test(phone);
    }
    
    // Next button handlers
    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (validateStep(formCurrentStep)) {
                if (formCurrentStep < steps.length) {
                    formCurrentStep++;
                    updateFormProgress();
                    
                    // Animate step transition
                    gsap.from(`.form-step:nth-child(${formCurrentStep})`, {
                        duration: 0.5,
                        x: 50,
                        opacity: 0,
                        ease: 'power2.out'
                    });
                }
            }
        });
    });
    
    // Previous button handlers
    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (formCurrentStep > 1) {
                formCurrentStep--;
                updateFormProgress();
                
                // Animate step transition
                gsap.from(`.form-step:nth-child(${formCurrentStep})`, {
                    duration: 0.5,
                    x: -50,
                    opacity: 0,
                    ease: 'power2.out'
                });
            }
        });
    });
    
    // Form submission
    if (submitBtn) {
        submitBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            if (validateStep(formCurrentStep)) {
                submitForm();
            }
        });
    }
    
    function submitForm() {
        // Show loading state
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
        submitBtn.disabled = true;
        
        // Simulate form submission
        setTimeout(() => {
            showSuccessModal();
            form.reset();
            formCurrentStep = 1;
            updateFormProgress();
            
            submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Envoyer ma demande';
            submitBtn.disabled = false;
        }, 2000);
    }
    
    // Initialize form
    updateFormProgress();
    
    // Add input animations
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            gsap.to(input, { duration: 0.3, scale: 1.02, ease: 'power2.out' });
        });
        
        input.addEventListener('blur', () => {
            gsap.to(input, { duration: 0.3, scale: 1, ease: 'power2.out' });
        });
    });
}

// ===== MODALS =====
function initializeModals() {
    const modals = document.querySelectorAll('.modal');
    const modalTriggers = document.querySelectorAll('[data-modal]');
    const modalCloses = document.querySelectorAll('.modal-close');
    
    // Open modal
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = trigger.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            
            if (modal) {
                openModal(modal);
            }
        });
    });
    
    // Close modal
    modalCloses.forEach(close => {
        close.addEventListener('click', () => {
            const modal = close.closest('.modal');
            closeModal(modal);
        });
    });
    
    // Close modal on backdrop click
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });
    
    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                closeModal(activeModal);
            }
        }
    });
}

function openModal(modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Animate modal content
    gsap.from(modal.querySelector('.modal-content'), {
        duration: 0.5,
        scale: 0.8,
        opacity: 0,
        ease: 'back.out(1.7)'
    });
}

function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function showSuccessModal() {
    const successModal = document.getElementById('success-modal');
    if (successModal) {
        openModal(successModal);
        
        // Trigger confetti effect
        createConfetti();
    }
}

function createConfetti() {
    const confettiContainer = document.createElement('div');
    confettiContainer.style.position = 'fixed';
    confettiContainer.style.top = '0';
    confettiContainer.style.left = '0';
    confettiContainer.style.width = '100%';
    confettiContainer.style.height = '100%';
    confettiContainer.style.pointerEvents = 'none';
    confettiContainer.style.zIndex = '10001';
    document.body.appendChild(confettiContainer);
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = Math.random() > 0.5 ? '#FFD700' : '#FFF';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = '50%';
        confettiContainer.appendChild(confetti);
        
        gsap.to(confetti, {
            duration: 3 + Math.random() * 2,
            y: window.innerHeight + 100,
            x: (Math.random() - 0.5) * 200,
            rotation: Math.random() * 360,
            ease: 'power2.out',
            onComplete: () => {
                confetti.remove();
            }
        });
    }
    
    setTimeout(() => {
        confettiContainer.remove();
    }, 6000);
}

// ===== BACK TO TOP =====
function initializeBackToTop() {
    const backToTopBtn = document.querySelector('.back-to-top');
    
    if (!backToTopBtn) return;
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== UTILITY FUNCTIONS =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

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

// ===== PERFORMANCE OPTIMIZATIONS =====
// Lazy load images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Optimize scroll events
const optimizedScroll = throttle(() => {
    updateParallax();
}, 16);

window.addEventListener('scroll', optimizedScroll);

// ===== ERROR HANDLING =====
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
});

// ===== ACCESSIBILITY =====
function initializeAccessibility() {
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Focus management for modals
    const focusableElements = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    
    function trapFocus(element) {
        const focusableContent = element.querySelectorAll(focusableElements);
        const firstFocusableElement = focusableContent[0];
        const lastFocusableElement = focusableContent[focusableContent.length - 1];
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusableElement) {
                        lastFocusableElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusableElement) {
                        firstFocusableElement.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    }
}

// Initialize accessibility features
initializeAccessibility();

// ===== ANALYTICS =====
function trackEvent(category, action, label) {
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label
        });
    }
}

// Track form interactions
document.addEventListener('click', (e) => {
    if (e.target.matches('.cta-primary, .cta-secondary')) {
        trackEvent('CTA', 'click', e.target.textContent);
    }
    
    if (e.target.matches('.service-cta')) {
        trackEvent('Service', 'click', e.target.closest('.service-card').querySelector('.service-title').textContent);
    }
    
    if (e.target.matches('.pricing-cta')) {
        trackEvent('Pricing', 'click', e.target.closest('.pricing-card').querySelector('.pricing-title').textContent);
    }
});

// ===== FINAL INITIALIZATION =====
// Ensure all scripts are loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize lazy loading
    initializeLazyLoading();
    
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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
    
    // Initialize tooltips
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
});

function showTooltip(e) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = e.target.getAttribute('data-tooltip');
    tooltip.style.position = 'absolute';
    tooltip.style.background = 'rgba(0, 0, 0, 0.9)';
    tooltip.style.color = '#FFD700';
    tooltip.style.padding = '0.5rem 1rem';
    tooltip.style.borderRadius = '5px';
    tooltip.style.fontSize = '0.8rem';
    tooltip.style.zIndex = '10000';
    tooltip.style.pointerEvents = 'none';
    
    document.body.appendChild(tooltip);
    
    const rect = e.target.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
    
    gsap.from(tooltip, { duration: 0.3, opacity: 0, y: 10, ease: 'power2.out' });
}

function hideTooltip() {
    const tooltip = document.querySelector('.tooltip');
    if (tooltip) {
        gsap.to(tooltip, { 
            duration: 0.3, 
            opacity: 0, 
            y: -10, 
            ease: 'power2.out',
            onComplete: () => tooltip.remove()
        });
    }
}

// ===== RESIZE HANDLER =====
window.addEventListener('resize', debounce(() => {
    // Update Three.js renderer size
    if (renderer) {
        const globeContainer = document.querySelector('.globe-container');
        if (globeContainer) {
            const size = Math.min(globeContainer.offsetWidth, 600);
            renderer.setSize(size, size);
        }
    }
    
    // Update carousel
    if (typeof updateCarousel === 'function') {
        updateCarousel();
    }
}, 250));

console.log('StudyGuide Morocco - Advanced Interactive Website Loaded Successfully! 🎓✨');

