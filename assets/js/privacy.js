// Privacy Page Specific JavaScript
class PrivacyPageController {
  constructor() {
    this.init();
  }

  init() {
    this.setupTableOfContents();
    this.setupSmoothScrolling();
    this.setupProgressIndicator();
  }

  setupTableOfContents() {
    const tocItems = document.querySelectorAll('.toc-item');
    const sections = document.querySelectorAll('.privacy-section');
    
    // Highlight active section in TOC
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          const activeTocItem = document.querySelector(`.toc-item[href="#${id}"]`);
          
          // Remove active class from all TOC items
          tocItems.forEach(item => item.classList.remove('active'));
          
          // Add active class to current TOC item
          if (activeTocItem) {
            activeTocItem.classList.add('active');
          }
        }
      });
    }, {
      threshold: 0.3,
      rootMargin: '-100px 0px -50% 0px'
    });

    sections.forEach(section => {
      observer.observe(section);
    });
  }

  setupSmoothScrolling() {
    const tocItems = document.querySelectorAll('.toc-item');
    
    tocItems.forEach(item => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = item.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
          const offsetTop = targetSection.offsetTop - 100; // Account for fixed navbar
          
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  setupProgressIndicator() {
    // Create progress indicator
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress';
    progressBar.innerHTML = '<div class="progress-fill"></div>';
    document.body.appendChild(progressBar);

    // Update progress on scroll
    window.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = (scrollTop / docHeight) * 100;
      
      const progressFill = progressBar.querySelector('.progress-fill');
      if (progressFill) {
        progressFill.style.width = `${scrollPercent}%`;
      }
    });

    // Add CSS for progress indicator
    const style = document.createElement('style');
    style.textContent = `
      .reading-progress {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 4px;
        background: var(--bg-tertiary);
        z-index: 1000;
      }
      
      .progress-fill {
        height: 100%;
        background: var(--gradient-primary);
        width: 0%;
        transition: width 0.1s ease;
      }
      
      .toc-item.active {
        color: var(--primary-color);
        font-weight: 600;
      }
      
      .toc-item.active::before {
        content: '→ ';
        margin-right: 0.5rem;
      }
    `;
    document.head.appendChild(style);
  }
}

// Initialize privacy page controller when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.privacyPageController = new PrivacyPageController();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = PrivacyPageController;
}

