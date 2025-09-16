/* ==========================================================================
   UTILITY FUNCTIONS
   ========================================================================== */
const utils = {
    debounce: (func, wait, immediate) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                timeout = null;
                if (!immediate) func.apply(this, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(this, args);
        };
    },

    isInViewport: (element) => {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },

    scrollToElement: (element, offset = 0) => {
        const targetPosition = element.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
};


/* ==========================================================================
   BASIC NAVIGATION
   ========================================================================== */
function scrollToTest() {
    const testSection = document.getElementById('test-section');
    if (testSection) {
        testSection.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}

function startTest() {
    window.location.href = 'test.html';
}


/* ==========================================================================
   ANIMATIONS ON SCROLL (Fade-in using IntersectionObserver)
   ========================================================================== */
function initializeIntersectionObserver() {
    if (!window.IntersectionObserver) {
        initializeScrollReveal(); // Fallback
        return;
    }

    const options = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, options);

    const revealElements = document.querySelectorAll('.scroll-reveal');
    revealElements.forEach(element => {
        observer.observe(element);
    });
}


/* ==========================================================================
   SCROLL REVEAL (Fallback if no IntersectionObserver)
   ========================================================================== */
function initializeScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;

        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('revealed');
            }
        });
    };

    // Initial + throttled scroll
    revealOnScroll();
    let ticking = false;
    const throttledReveal = () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                revealOnScroll();
                ticking = false;
            });
            ticking = true;
        }
    };
    window.addEventListener('scroll', throttledReveal);
}


/* ==========================================================================
   FADE-IN ANIMATION USING IntersectionObserver
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in');
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, options);

    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease';
        observer.observe(el);
    });
});


/* ==========================================================================
   SMOOTH SCROLL FOR ANCHOR LINKS
   ========================================================================== */
function initializeSmoothScrolling() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function (event) {
            event.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const headerHeight = 80;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}


/* ==========================================================================
   PARALLAX EFFECT FOR HERO SECTION
   ========================================================================== */
function initializeParallaxEffect() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;

    let ticking = false;

    const updateParallax = () => {
        const scrolled = window.pageYOffset;
        heroSection.style.transform = `translateY(${scrolled * 0.5}px)`;
        ticking = false;
    };

    const requestParallaxUpdate = () => {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    };

    window.addEventListener('scroll', requestParallaxUpdate);
}


/* ==========================================================================
   FLOATING SHAPES IN HERO SECTION
   ========================================================================== */
function initializeFloatingShapes() {
    const heroSection = document.querySelector('.hero');
    const floatingShapes = heroSection?.querySelectorAll('.floating-shape');
    if (!floatingShapes) return;

    floatingShapes.forEach((shape, index) => {
        const animateShape = () => {
            const randomX = Math.random() * 50 - 25;
            const randomY = Math.random() * 30 - 15;
            const randomRotation = Math.random() * 360;

            shape.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomRotation}deg)`;
        };

        setTimeout(animateShape, index * 1000);
        setInterval(animateShape, 8000 + index * 2000);
    });
}


/* ==========================================================================
   COUNTER ANIMATION FOR STATISTICS
   ========================================================================== */
function initializeCounterAnimation() {
    const statNumbers = document.querySelectorAll('.stat-number, .trust-number');

    const animateCounter = (element) => {
        const target = element.textContent.replace(/\D/g, '');
        const increment = Math.ceil(parseInt(target) / 50);
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= parseInt(target)) {
                current = parseInt(target);
                clearInterval(timer);
            }

            const originalText = element.textContent;
            const suffix = originalText.replace(/[\d,]/g, '');
            element.textContent = current.toLocaleString() + suffix;
        }, 30);
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    });

    statNumbers.forEach(number => {
        counterObserver.observe(number);
    });
}


/* ==========================================================================
   BUTTON INTERACTIONS
   ========================================================================== */
function initializeButtonAnimations() {
    const buttons = document.querySelectorAll('.hero-btn, .cta-btn, .nav-btn');

    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => button.style.transform = 'translateY(-3px)');
        button.addEventListener('mouseleave', () => button.style.transform = 'translateY(0)');
        button.addEventListener('mousedown', () => button.style.transform = 'translateY(-1px)');
        button.addEventListener('mouseup', () => button.style.transform = 'translateY(-3px)');
    });
}


/* ==========================================================================
   LOADING ANIMATION ON PAGE LOAD
   ========================================================================== */
function initializeLoadingAnimation() {
    const body = document.body;

    window.addEventListener('load', () => {
        body.classList.add('page-loaded');

        setTimeout(() => {
            const initialElements = document.querySelectorAll('.hero-badge, .hero h1, .hero-subtitle, .hero-buttons');
            initialElements.forEach((element, index) => {
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, index * 200);
            });
        }, 100);
    });
}


/* ==========================================================================
   APP INITIALIZATION
   ========================================================================== */
function initializeApp() {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeApp);
        return;
    }

    try {
        initializeIntersectionObserver();
        initializeSmoothScrolling();
        initializeFloatingShapes();
        initializeCounterAnimation();
        initializeButtonAnimations();
        initializeLoadingAnimation();

        if (window.innerWidth > 768) {
            initializeParallaxEffect();
        }

        console.log('VocaTest app initialized successfully');
    } catch (error) {
        console.error('Error initializing VocaTest app:', error);
        initializeScrollReveal(); // Fallback
    }
}


/* ==========================================================================
   RESPONSIVE HANDLING ON RESIZE
   ========================================================================== */
window.addEventListener('resize', utils.debounce(() => {
    console.log('Window resized, adjusting responsive features');
}, 250));


/* ==========================================================================
   LAUNCH APP
   ========================================================================== */
initializeApp();
