// FAQ Page JavaScript
class FAQManager {
    constructor() {
        this.faqItems = document.querySelectorAll('.faq-item');
        this.categoryBtns = document.querySelectorAll('.category-btn');
        this.searchInput = document.getElementById('faqSearch');
        this.faqSections = document.querySelectorAll('.faq-section');
        
        this.init();
    }
    
    init() {
        this.setupFAQItems();
        this.setupCategoryFilter();
        this.setupSearch();
        this.setupAnimations();
    }
    
    setupFAQItems() {
        this.faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                this.toggleFAQ(item);
            });
        });
    }
    
    toggleFAQ(item) {
        const isActive = item.classList.contains('active');
        
        // Close all other FAQ items
        this.faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        if (isActive) {
            item.classList.remove('active');
        } else {
            item.classList.add('active');
        }
    }
    
    setupCategoryFilter() {
        this.categoryBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.getAttribute('data-category');
                this.filterByCategory(category);
                
                // Update active button
                this.categoryBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    }
    
    filterByCategory(category) {
        this.faqSections.forEach(section => {
            const sectionCategory = section.getAttribute('data-category');
            
            if (category === 'all' || sectionCategory === category) {
                section.style.display = 'block';
                section.style.animation = 'fadeInUp 0.5s ease-out';
            } else {
                section.style.display = 'none';
            }
        });
        
        // Reset search when filtering
        if (this.searchInput) {
            this.searchInput.value = '';
        }
    }
    
    setupSearch() {
        if (!this.searchInput) return;
        
        this.searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            this.searchFAQs(query);
        });
        
        // Clear search on escape
        this.searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.searchInput.value = '';
                this.clearSearch();
            }
        });
    }
    
    searchFAQs(query) {
        if (!query) {
            this.clearSearch();
            return;
        }
        
        let hasResults = false;
        
        this.faqSections.forEach(section => {
            const faqItems = section.querySelectorAll('.faq-item');
            let sectionHasResults = false;
            
            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question h3').textContent.toLowerCase();
                const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
                
                if (question.includes(query) || answer.includes(query)) {
                    item.style.display = 'block';
                    this.highlightText(item, query);
                    sectionHasResults = true;
                    hasResults = true;
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Show/hide section based on results
            section.style.display = sectionHasResults ? 'block' : 'none';
        });
        
        // Show no results message if needed
        this.showNoResults(hasResults);
    }
    
    highlightText(item, query) {
        const question = item.querySelector('.faq-question h3');
        const answer = item.querySelector('.faq-answer');
        
        // Remove existing highlights
        this.removeHighlights(question);
        this.removeHighlights(answer);
        
        // Add new highlights
        this.addHighlights(question, query);
        this.addHighlights(answer, query);
    }
    
    addHighlights(element, query) {
        const text = element.textContent;
        const regex = new RegExp(`(${query})`, 'gi');
        const highlightedText = text.replace(regex, '<span class="search-highlight">$1</span>');
        element.innerHTML = highlightedText;
    }
    
    removeHighlights(element) {
        const highlights = element.querySelectorAll('.search-highlight');
        highlights.forEach(highlight => {
            highlight.outerHTML = highlight.textContent;
        });
    }
    
    clearSearch() {
        this.faqSections.forEach(section => {
            section.style.display = 'block';
            const faqItems = section.querySelectorAll('.faq-item');
            faqItems.forEach(item => {
                item.style.display = 'block';
                this.removeHighlights(item.querySelector('.faq-question h3'));
                this.removeHighlights(item.querySelector('.faq-answer'));
            });
        });
        
        this.hideNoResults();
    }
    
    showNoResults(hasResults) {
        let noResultsMsg = document.getElementById('noResultsMsg');
        
        if (!hasResults && !noResultsMsg) {
            noResultsMsg = document.createElement('div');
            noResultsMsg.id = 'noResultsMsg';
            noResultsMsg.className = 'no-results';
            noResultsMsg.innerHTML = `
                <div class="no-results-content">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"/>
                        <path d="M21 21l-4.35-4.35"/>
                        <line x1="11" y1="8" x2="11" y2="14"/>
                        <line x1="8" y1="11" x2="14" y2="11"/>
                    </svg>
                    <h3>Aradığınız soru bulunamadı</h3>
                    <p>Farklı anahtar kelimeler deneyin veya kategoriler arasında arama yapın.</p>
                </div>
            `;
            
            const faqContent = document.querySelector('.faq-content');
            faqContent.appendChild(noResultsMsg);
        } else if (hasResults && noResultsMsg) {
            noResultsMsg.remove();
        }
    }
    
    hideNoResults() {
        const noResultsMsg = document.getElementById('noResultsMsg');
        if (noResultsMsg) {
            noResultsMsg.remove();
        }
    }
    
    setupAnimations() {
        // Intersection Observer for scroll animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        // Observe FAQ sections
        this.faqSections.forEach(section => {
            observer.observe(section);
        });
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new FAQManager();
});

// Add CSS for animations and no results
const style = document.createElement('style');
style.textContent = `
    .no-results {
        text-align: center;
        padding: var(--spacing-3xl);
        background: var(--bg-card);
        border: 1px solid var(--border-primary);
        border-radius: var(--radius-xl);
        margin: var(--spacing-xl) 0;
    }
    
    .no-results-content svg {
        width: 4rem;
        height: 4rem;
        color: var(--text-tertiary);
        margin-bottom: var(--spacing-lg);
    }
    
    .no-results-content h3 {
        font-size: 1.5rem;
        font-weight: 600;
        color: var(--text-primary);
        margin-bottom: var(--spacing-md);
    }
    
    .no-results-content p {
        color: var(--text-secondary);
        font-size: 1rem;
    }
    
    .animate-in {
        animation: fadeInUp 0.6s ease-out forwards;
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
    
    .search-highlight {
        background: rgba(99, 102, 241, 0.2);
        padding: 2px 4px;
        border-radius: 3px;
        font-weight: 600;
    }
`;
document.head.appendChild(style);

