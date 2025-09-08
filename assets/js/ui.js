/**
 * UI Enhancement JavaScript
 * Handles homepage animations, scroll effects, and interactive elements
 */

class UIEnhancements {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupIntersectionObserver();
        this.setupParallaxEffects();
        this.setupHoverEffects();
        this.setupLoadingAnimations();
    }

    setupScrollAnimations() {
        // Add scroll-triggered animations
        window.addEventListener('scroll', this.throttle(() => {
            this.handleScrollAnimations();
        }, 16)); // 60fps
    }

    setupIntersectionObserver() {
        // Create intersection observer for fade-in animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animateElements = document.querySelectorAll('.feature-card, .benefit-item, .stat-item');
        animateElements.forEach(el => {
            this.observer.observe(el);
        });
    }

    setupParallaxEffects() {
        // Add subtle parallax effect to hero background
        window.addEventListener('scroll', this.throttle(() => {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            
            if (hero) {
                const rate = scrolled * -0.5;
                hero.style.transform = `translateY(${rate}px)`;
            }
        }, 16));
    }

    setupHoverEffects() {
        // Enhanced hover effects for cards
        const cards = document.querySelectorAll('.feature-card, .benefit-item, .stat-item');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                this.addHoverEffect(e.target);
            });
            
            card.addEventListener('mouseleave', (e) => {
                this.removeHoverEffect(e.target);
            });
        });
    }

    setupLoadingAnimations() {
        // Add loading animation to page
        window.addEventListener('load', () => {
            document.body.classList.add('loaded');
            
            // Animate hero elements
            const heroTitle = document.querySelector('.hero-title');
            const heroDescription = document.querySelector('.hero-description');
            const heroActions = document.querySelector('.hero-actions');
            
            if (heroTitle) {
                setTimeout(() => heroTitle.classList.add('animate-in'), 100);
            }
            if (heroDescription) {
                setTimeout(() => heroDescription.classList.add('animate-in'), 200);
            }
            if (heroActions) {
                setTimeout(() => heroActions.classList.add('animate-in'), 300);
            }
        });
    }

    handleScrollAnimations() {
        const scrolled = window.pageYOffset;
        const windowHeight = window.innerHeight;
        
        // Update progress indicators
        this.updateScrollProgress(scrolled);
        
        // Handle navbar background
        this.handleNavbarBackground(scrolled);
    }

    updateScrollProgress(scrolled) {
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const progress = (scrolled / documentHeight) * 100;
        
        // Update any progress bars or indicators
        const progressElements = document.querySelectorAll('.scroll-progress');
        progressElements.forEach(el => {
            el.style.width = `${progress}%`;
        });
    }

    handleNavbarBackground(scrolled) {
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            if (scrolled > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    }

    addHoverEffect(element) {
        element.style.transform = 'translateY(-8px) scale(1.02)';
        element.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
    }

    removeHoverEffect(element) {
        element.style.transform = '';
        element.style.boxShadow = '';
    }

    throttle(func, limit) {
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
}

// Initialize UI enhancements when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new UIEnhancements();
});

// Add CSS for animations
const animationStyles = `
    .animate-in {
        animation: fadeInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
    }
    
    .navbar.scrolled {
        background: rgba(var(--bg-primary-rgb), 0.95);
        backdrop-filter: blur(20px);
        border-bottom: 1px solid var(--border-primary);
    }
    
    .loaded .hero-title,
    .loaded .hero-description,
    .loaded .hero-actions {
        opacity: 0;
        transform: translateY(30px);
    }
    
    .loaded .hero-title.animate-in,
    .loaded .hero-description.animate-in,
    .loaded .hero-actions.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .scroll-progress {
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, var(--accent-primary), var(--accent-secondary));
        z-index: 1000;
        transition: width 0.1s ease;
    }
`;

// Add styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = animationStyles;
document.head.appendChild(styleSheet);

