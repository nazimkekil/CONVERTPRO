// Contact Page Specific JavaScript
class ContactPageController {
  constructor() {
    this.form = null;
    this.init();
  }

  init() {
    this.setupForm();
    this.setupFAQ();
    this.setupCharacterCounter();
    this.setupPhoneMask();
  }

  setupForm() {
    this.form = document.getElementById('contactForm');
    if (!this.form) return;

    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleFormSubmit();
    });

    // Real-time validation
    const inputs = this.form.querySelectorAll('input, textarea, select');
    inputs.forEach(input => {
      input.addEventListener('blur', () => {
        this.validateField(input);
      });
      
      input.addEventListener('input', () => {
        this.clearFieldError(input);
        this.addFieldSuccess(input);
      });
      
      input.addEventListener('focus', () => {
        this.clearFieldError(input);
      });
    });
  }

  setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
      const question = item.querySelector('.faq-question');
      const answer = item.querySelector('.faq-answer');
      const toggle = item.querySelector('.faq-toggle');
      
      if (question && answer && toggle) {
        question.addEventListener('click', () => {
          this.toggleFAQ(item, answer, toggle);
        });
      }
    });
  }

  setupCharacterCounter() {
    const messageTextarea = document.getElementById('message');
    const charCount = document.getElementById('charCount');
    
    if (messageTextarea && charCount) {
      messageTextarea.addEventListener('input', () => {
        const count = messageTextarea.value.length;
        const maxLength = parseInt(messageTextarea.getAttribute('maxlength'));
        charCount.textContent = count;
        
        // Update character count styling with enhanced feedback
        const characterCountElement = charCount.parentElement;
        characterCountElement.classList.remove('warning', 'error');
        
        if (count > maxLength * 0.9) {
          characterCountElement.classList.add('error');
          messageTextarea.classList.add('error');
        } else if (count > maxLength * 0.8) {
          characterCountElement.classList.add('warning');
          messageTextarea.classList.remove('error');
        } else {
          messageTextarea.classList.remove('error');
        }
        
        // Add success state for good character count
        if (count >= 10 && count <= maxLength * 0.7) {
          messageTextarea.classList.add('success');
          setTimeout(() => {
            messageTextarea.classList.remove('success');
          }, 2000);
        }
        
        // Auto-resize textarea with improved logic
        this.autoResizeTextarea(messageTextarea);
      });
      
      // Initial resize
      this.autoResizeTextarea(messageTextarea);
    }
  }
  
  autoResizeTextarea(textarea) {
    // Reset height to auto to get the correct scrollHeight
    textarea.style.height = 'auto';
    
    // Calculate new height with new smaller dimensions
    const scrollHeight = textarea.scrollHeight;
    const minHeight = 60; // New smaller minimum height
    const maxHeight = 150; // New smaller maximum height
    
    // Set height within bounds
    const newHeight = Math.max(minHeight, Math.min(scrollHeight, maxHeight));
    textarea.style.height = newHeight + 'px';
    
    // Show scrollbar if content exceeds max height
    if (scrollHeight > maxHeight) {
      textarea.style.overflowY = 'auto';
    } else {
      textarea.style.overflowY = 'hidden';
    }
    
    // Add smooth transition for height changes
    textarea.style.transition = 'height 0.2s ease-out';
  }

  setupPhoneMask() {
    const phoneInput = document.getElementById('phone');
    if (!phoneInput) return;

    phoneInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      
      if (value.length > 0) {
        if (value.startsWith('90')) {
          value = value.substring(2);
        }
        
        if (value.length >= 10) {
          value = value.substring(0, 10);
          value = value.replace(/(\d{3})(\d{3})(\d{2})(\d{2})/, '+90 ($1) $2 $3 $4');
        } else if (value.length >= 7) {
          value = value.replace(/(\d{3})(\d{3})(\d{2})/, '+90 ($1) $2 $3');
        } else if (value.length >= 4) {
          value = value.replace(/(\d{3})(\d{3})/, '+90 ($1) $2');
        } else if (value.length >= 1) {
          value = value.replace(/(\d{3})/, '+90 ($1');
        }
      }
      
      e.target.value = value;
    });
  }

  toggleFAQ(item, answer, toggle) {
    const isOpen = item.classList.contains('open');
    
    // Close all other FAQ items
    document.querySelectorAll('.faq-item').forEach(faqItem => {
      if (faqItem !== item) {
        faqItem.classList.remove('open');
        const otherAnswer = faqItem.querySelector('.faq-answer');
        const otherToggle = faqItem.querySelector('.faq-toggle');
        if (otherAnswer && otherToggle) {
          otherAnswer.style.maxHeight = '0';
          otherToggle.textContent = '+';
        }
      }
    });
    
    // Toggle current item
    if (isOpen) {
      item.classList.remove('open');
      answer.style.maxHeight = '0';
      toggle.textContent = '+';
    } else {
      item.classList.add('open');
      answer.style.maxHeight = answer.scrollHeight + 'px';
      toggle.textContent = '−';
    }
  }

  async handleFormSubmit() {
    if (!this.validateForm()) {
      return;
    }

    const formData = this.getFormData();
    const submitBtn = this.form.querySelector('button[type="submit"]');
    
    // Show loading state
    this.setLoadingState(submitBtn, true);
    
    try {
      // Simulate form submission
      await this.submitForm(formData);
      
      // Show success message
      this.showSuccessMessage();
      this.form.reset();
      this.resetCharacterCounter();
      
    } catch (error) {
      this.showErrorMessage(error.message);
    } finally {
      this.setLoadingState(submitBtn, false);
    }
  }

  validateForm() {
    const requiredFields = this.form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });
    
    return isValid;
  }

  validateField(field) {
    const value = field.value.trim();
    const type = field.type;
    let isValid = true;
    let errorMessage = '';
    
    // Clear previous error
    this.clearFieldError(field);
    
    // Required validation
    if (field.hasAttribute('required') && !value) {
      isValid = false;
      errorMessage = 'Bu alan zorunludur';
    }
    
    // Email validation
    if (type === 'email' && value) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        isValid = false;
        errorMessage = 'Geçerli bir e-posta adresi girin';
      }
    }
    
    // Phone validation
    if (type === 'tel' && value) {
      const phoneRegex = /^\+90 \(\d{3}\) \d{3} \d{2} \d{2}$/;
      if (!phoneRegex.test(value)) {
        isValid = false;
        errorMessage = 'Geçerli bir telefon numarası girin';
      }
    }
    
    // Min length validation
    const minLength = field.getAttribute('minlength');
    if (minLength && value.length < parseInt(minLength)) {
      isValid = false;
      errorMessage = `En az ${minLength} karakter girin`;
    }
    
    // Max length validation
    const maxLength = field.getAttribute('maxlength');
    if (maxLength && value.length > parseInt(maxLength)) {
      isValid = false;
      errorMessage = `En fazla ${maxLength} karakter girin`;
    }
    
    if (!isValid) {
      this.showFieldError(field, errorMessage);
    }
    
    return isValid;
  }

  showFieldError(field, message) {
    field.classList.add('error');
    
    const errorElement = document.createElement('div');
    errorElement.className = 'form-error';
    errorElement.textContent = message;
    
    field.parentNode.appendChild(errorElement);
  }

  clearFieldError(field) {
    field.classList.remove('error');
    const errorElement = field.parentNode.querySelector('.form-error');
    if (errorElement) {
      errorElement.remove();
    }
  }

  addFieldSuccess(field) {
    if (field.value.trim() && !field.classList.contains('error')) {
      field.classList.add('success');
      setTimeout(() => {
        field.classList.remove('success');
      }, 2000);
    }
  }

  getFormData() {
    const formData = new FormData(this.form);
    const data = {};
    
    for (let [key, value] of formData.entries()) {
      data[key] = value;
    }
    
    return data;
  }

  async submitForm(data) {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Simulate random success/failure
        if (Math.random() > 0.1) { // 90% success rate
          resolve({ success: true, message: 'Mesajınız başarıyla gönderildi' });
        } else {
          reject(new Error('Sunucu hatası. Lütfen tekrar deneyin.'));
        }
      }, 2000);
    });
  }

  setLoadingState(button, isLoading) {
    if (isLoading) {
      button.disabled = true;
      button.innerHTML = `
        <div class="spinner spinner-small"></div>
        <span>Gönderiliyor...</span>
      `;
    } else {
      button.disabled = false;
      button.innerHTML = `
        <span>Mesaj Gönder</span>
        <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <line x1="22" y1="2" x2="11" y2="13"></line>
          <polygon points="22,2 15,22 11,13 2,9 22,2"></polygon>
        </svg>
      `;
    }
  }

  showSuccessMessage() {
    if (window.uiManager) {
      window.uiManager.showNotification('Mesajınız başarıyla gönderildi! En kısa sürede size dönüş yapacağız.', 'success', 5000);
    } else {
      alert('Mesajınız başarıyla gönderildi!');
    }
  }

  showErrorMessage(message) {
    if (window.uiManager) {
      window.uiManager.showNotification(message, 'error');
    } else {
      alert('Hata: ' + message);
    }
  }

  resetCharacterCounter() {
    const charCount = document.getElementById('charCount');
    if (charCount) {
      charCount.textContent = '0';
      charCount.style.color = 'var(--text-secondary)';
    }
  }
}

// Initialize contact page controller when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.contactPageController = new ContactPageController();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ContactPageController;
}
