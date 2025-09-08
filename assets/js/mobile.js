// Mobile Navigation and Touch Interactions
class MobileNavigation {
    constructor() {
        this.mobileMenuToggle = document.getElementById('mobileMenuToggle');
        this.mobileMenu = document.getElementById('mobileMenu');
        this.isMenuOpen = false;
        
        this.init();
    }
    
    init() {
        if (this.mobileMenuToggle && this.mobileMenu) {
            this.mobileMenuToggle.addEventListener('click', () => this.toggleMenu());
            
            // Close menu when clicking on a link
            const mobileLinks = this.mobileMenu.querySelectorAll('.nav-link');
            mobileLinks.forEach(link => {
                link.addEventListener('click', () => this.closeMenu());
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!this.mobileMenu.contains(e.target) && 
                    !this.mobileMenuToggle.contains(e.target) && 
                    this.isMenuOpen) {
                    this.closeMenu();
                }
            });
            
            // Handle window resize
            window.addEventListener('resize', () => {
                if (window.innerWidth > 768 && this.isMenuOpen) {
                    this.closeMenu();
                }
            });
        }
    }
    
    toggleMenu() {
        if (this.isMenuOpen) {
            this.closeMenu();
        } else {
            this.openMenu();
        }
    }
    
    openMenu() {
        this.mobileMenuToggle.classList.add('active');
        this.mobileMenu.classList.add('active');
        this.isMenuOpen = true;
        document.body.style.overflow = 'hidden';
    }
    
    closeMenu() {
        this.mobileMenuToggle.classList.remove('active');
        this.mobileMenu.classList.remove('active');
        this.isMenuOpen = false;
        document.body.style.overflow = '';
    }
}

// Touch-friendly interactions
class TouchInteractions {
    constructor() {
        this.init();
    }
    
    init() {
        // Add touch feedback to buttons
        this.addTouchFeedback();
        
        // Improve form interactions on mobile
        this.enhanceFormInteractions();
        
        // Add swipe gestures for mobile
        this.addSwipeGestures();
    }
    
    addTouchFeedback() {
        const buttons = document.querySelectorAll('.btn, .nav-link, .card, .feature-card, .format-card');
        
        buttons.forEach(button => {
            button.addEventListener('touchstart', (e) => {
                button.style.transform = 'scale(0.98)';
            });
            
            button.addEventListener('touchend', (e) => {
                setTimeout(() => {
                    button.style.transform = '';
                }, 150);
            });
        });
    }
    
    enhanceFormInteractions() {
        const inputs = document.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            // Prevent zoom on focus for iOS
            if (input.type === 'text' || input.type === 'email' || input.type === 'tel') {
                input.addEventListener('focus', () => {
                    if (window.innerWidth < 768) {
                        input.style.fontSize = '16px';
                    }
                });
            }
            
            // Add visual feedback
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', () => {
                input.parentElement.classList.remove('focused');
            });
        });
    }
    
    addSwipeGestures() {
        let startX = 0;
        let startY = 0;
        
        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });
        
        document.addEventListener('touchend', (e) => {
            if (!startX || !startY) return;
            
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            
            const diffX = startX - endX;
            const diffY = startY - endY;
            
            // Horizontal swipe
            if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    // Swipe left - could be used for navigation
                    this.handleSwipeLeft();
                } else {
                    // Swipe right - could be used for navigation
                    this.handleSwipeRight();
                }
            }
            
            startX = 0;
            startY = 0;
        });
    }
    
    handleSwipeLeft() {
        // Could be used for next page navigation
        console.log('Swipe left detected');
    }
    
    handleSwipeRight() {
        // Could be used for previous page navigation
        console.log('Swipe right detected');
    }
}

// Responsive utilities
class ResponsiveUtils {
    constructor() {
        this.init();
    }
    
    init() {
        this.handleViewportChanges();
        this.optimizeImages();
        this.adjustSpacing();
    }
    
    handleViewportChanges() {
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
                this.adjustLayout();
            }, 250);
        });
    }
    
    adjustLayout() {
        const isMobile = window.innerWidth <= 768;
        const isTablet = window.innerWidth > 768 && window.innerWidth <= 1024;
        
        document.body.classList.toggle('mobile', isMobile);
        document.body.classList.toggle('tablet', isTablet);
        document.body.classList.toggle('desktop', !isMobile && !isTablet);
    }
    
    optimizeImages() {
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            if (window.innerWidth <= 768) {
                img.style.maxWidth = '100%';
                img.style.height = 'auto';
            }
        });
    }
    
    adjustSpacing() {
        const isMobile = window.innerWidth <= 768;
        const containers = document.querySelectorAll('.container');
        
        containers.forEach(container => {
            if (isMobile) {
                container.style.paddingLeft = '1rem';
                container.style.paddingRight = '1rem';
            } else {
                container.style.paddingLeft = '';
                container.style.paddingRight = '';
            }
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new MobileNavigation();
    new TouchInteractions();
    new ResponsiveUtils();
});

// Export for use in other modules
window.MobileNavigation = MobileNavigation;
window.TouchInteractions = TouchInteractions;
window.ResponsiveUtils = ResponsiveUtils;

