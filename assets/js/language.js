// Language Management System
class LanguageManager {
  constructor() {
    this.currentLanguage = this.getStoredLanguage() || 'tr';
    this.translations = {
      tr: {
        // Navigation
        'nav.home': 'Ana Sayfa',
        'nav.converter': 'Dönüştürücü',
        'nav.about': 'Hakkımızda',
        'nav.contact': 'İletişim',
        
        // Hero Section
        'hero.title': 'PDF Dönüştürücü',
        'hero.subtitle': 'Profesyonel Çözüm',
        'hero.description': 'PDF dosyalarınızı kolayca Word, Excel, PowerPoint ve resim formatlarına dönüştürün. Güvenli, hızlı ve kullanıcı dostu arayüz.',
        'hero.start': 'Dönüştürmeye Başla',
        'hero.learn': 'Daha Fazla Bilgi',
        
        // Features
        'features.title': 'Desteklenen Formatlar',
        'features.description': 'PDF dosyalarınızı 8 farklı formata dönüştürebilirsiniz',
        'features.word': 'Word (DOC/DOCX)',
        'features.word.desc': 'PDF\'leri düzenlenebilir Word belgelerine dönüştürün',
        'features.excel': 'Excel (XLS/XLSX)',
        'features.excel.desc': 'Tablo verilerini Excel formatında alın',
        'features.powerpoint': 'PowerPoint (PPT/PPTX)',
        'features.powerpoint.desc': 'Sunumları PowerPoint formatına çevirin',
        'features.image': 'Resim (JPG/PNG)',
        'features.image.desc': 'PDF sayfalarını yüksek kaliteli resimlere dönüştürün',
        
        // Benefits
        'benefits.title': 'Neden PDF Converter Pro?',
        'benefits.fast': 'Hızlı Dönüşüm',
        'benefits.fast.desc': 'Gelişmiş algoritmalar ile saniyeler içinde dönüşüm',
        'benefits.secure': 'Güvenli İşlem',
        'benefits.secure.desc': 'Dosyalarınız sunucularımızda saklanmaz, tamamen güvenli',
        'benefits.mobile': 'Mobil Uyumlu',
        'benefits.mobile.desc': 'Tüm cihazlarda mükemmel çalışan responsive tasarım',
        'benefits.modern': 'Modern Arayüz',
        'benefits.modern.desc': 'Kullanıcı dostu ve görsel olarak çekici tasarım',
        
        // Stats
        'stats.files': 'Dönüştürülen Dosya',
        'stats.formats': 'Desteklenen Format',
        'stats.success': 'Başarı Oranı',
        'stats.availability': 'Kullanılabilirlik',
        
        // CTA
        'cta.title': 'Hemen Başlayın',
        'cta.description': 'PDF dosyalarınızı dönüştürmek için sadece birkaç tıklama yeterli',
        'cta.button': 'Ücretsiz Dönüştür',
        
        // Footer
        'footer.description': 'Profesyonel PDF dönüştürme çözümleri',
        'footer.quick': 'Hızlı Linkler',
        'footer.support': 'Destek',
        'footer.contact': 'İletişim',
        'footer.copyright': 'Tüm hakları saklıdır.',
        
        // Common
        'common.loading': 'Yükleniyor...',
        'common.error': 'Hata',
        'common.success': 'Başarılı',
        'common.cancel': 'İptal',
        'common.save': 'Kaydet',
        'common.delete': 'Sil',
        'common.edit': 'Düzenle',
        'common.close': 'Kapat',
        
        // Converter Page
        'converter.upload.title': 'PDF Dosyanızı Yükleyin',
        'converter.upload.description': 'Dosyayı buraya sürükleyip bırakın veya seçmek için tıklayın',
        'converter.format.title': 'Dönüştürme Formatı Seçin',
        'converter.format.description': 'PDF dosyanızı hangi formata dönüştürmek istiyorsunuz?',
        'converter.download.title': 'Dönüşüm Tamamlandı!',
        'converter.download.description': 'Dosyanız başarıyla dönüştürüldü. İndirmek için aşağıdaki butona tıklayın.',
        
        // About Page
        'about.title': 'Hakkımızda',
        'about.description': 'PDF dönüştürme teknolojisinde öncü olan ekibimizle tanışın',
        'about.mission': 'Misyonumuz',
        'about.mission.desc': 'Dijital dönüşümde herkesin ihtiyaç duyduğu araçları sağlamak',
        'about.story': 'Hikayemiz',
        'about.values': 'Değerlerimiz',
        'about.team': 'Ekibimiz',
        
        // Contact Page
        'contact.title': 'İletişim',
        'contact.description': 'Sorularınız için bizimle iletişime geçin',
        'contact.form.title': 'Bize Mesaj Gönderin',
        'contact.form.name': 'Ad Soyad',
        'contact.form.email': 'E-posta',
        'contact.form.message': 'Mesajınız',
        'contact.form.submit': 'Mesaj Gönder',
        'contact.info.title': 'İletişim Bilgileri',
        'contact.info.desc': 'Bize ulaşmanın farklı yolları',
        
        // Privacy Page
        'privacy.title': 'Gizlilik Politikası',
        'privacy.description': 'Kişisel verilerinizin korunması bizim için önemlidir',
        'privacy.last.updated': 'Son güncelleme',
        'privacy.toc.title': 'İçindekiler',
        'privacy.data.collection': 'Veri Toplama',
        'privacy.data.usage': 'Veri Kullanımı',
        'privacy.data.protection': 'Veri Koruma',
        'privacy.cookies': 'Çerezler',
        'privacy.rights': 'Kullanıcı Hakları'
      },
      en: {
        // Navigation
        'nav.home': 'Home',
        'nav.converter': 'Converter',
        'nav.about': 'About',
        'nav.contact': 'Contact',
        
        // Hero Section
        'hero.title': 'PDF Converter',
        'hero.subtitle': 'Professional Solution',
        'hero.description': 'Easily convert your PDF files to Word, Excel, PowerPoint and image formats. Secure, fast and user-friendly interface.',
        'hero.start': 'Start Converting',
        'hero.learn': 'Learn More',
        
        // Features
        'features.title': 'Supported Formats',
        'features.description': 'Convert your PDF files to 8 different formats',
        'features.word': 'Word (DOC/DOCX)',
        'features.word.desc': 'Convert PDFs to editable Word documents',
        'features.excel': 'Excel (XLS/XLSX)',
        'features.excel.desc': 'Get table data in Excel format',
        'features.powerpoint': 'PowerPoint (PPT/PPTX)',
        'features.powerpoint.desc': 'Convert presentations to PowerPoint format',
        'features.image': 'Image (JPG/PNG)',
        'features.image.desc': 'Convert PDF pages to high-quality images',
        
        // Benefits
        'benefits.title': 'Why PDF Converter Pro?',
        'benefits.fast': 'Fast Conversion',
        'benefits.fast.desc': 'Convert in seconds with advanced algorithms',
        'benefits.secure': 'Secure Process',
        'benefits.secure.desc': 'Your files are not stored on our servers, completely secure',
        'benefits.mobile': 'Mobile Compatible',
        'benefits.mobile.desc': 'Responsive design that works perfectly on all devices',
        'benefits.modern': 'Modern Interface',
        'benefits.modern.desc': 'User-friendly and visually appealing design',
        
        // Stats
        'stats.files': 'Converted Files',
        'stats.formats': 'Supported Formats',
        'stats.success': 'Success Rate',
        'stats.availability': 'Availability',
        
        // CTA
        'cta.title': 'Get Started Now',
        'cta.description': 'Just a few clicks to convert your PDF files',
        'cta.button': 'Convert for Free',
        
        // Footer
        'footer.description': 'Professional PDF conversion solutions',
        'footer.quick': 'Quick Links',
        'footer.support': 'Support',
        'footer.contact': 'Contact',
        'footer.copyright': 'All rights reserved.',
        
        // Common
        'common.loading': 'Loading...',
        'common.error': 'Error',
        'common.success': 'Success',
        'common.cancel': 'Cancel',
        'common.save': 'Save',
        'common.delete': 'Delete',
        'common.edit': 'Edit',
        'common.close': 'Close',
        
        // Converter Page
        'converter.upload.title': 'Upload Your PDF File',
        'converter.upload.description': 'Drag and drop your file here or click to select',
        'converter.format.title': 'Select Conversion Format',
        'converter.format.description': 'What format would you like to convert your PDF to?',
        'converter.download.title': 'Conversion Complete!',
        'converter.download.description': 'Your file has been successfully converted. Click the button below to download.',
        
        // About Page
        'about.title': 'About Us',
        'about.description': 'Meet our team that pioneers PDF conversion technology',
        'about.mission': 'Our Mission',
        'about.mission.desc': 'Providing the tools everyone needs in digital transformation',
        'about.story': 'Our Story',
        'about.values': 'Our Values',
        'about.team': 'Our Team',
        
        // Contact Page
        'contact.title': 'Contact',
        'contact.description': 'Get in touch with us for your questions',
        'contact.form.title': 'Send us a Message',
        'contact.form.name': 'Full Name',
        'contact.form.email': 'Email',
        'contact.form.message': 'Your Message',
        'contact.form.submit': 'Send Message',
        'contact.info.title': 'Contact Information',
        'contact.info.desc': 'Different ways to reach us',
        
        // Privacy Page
        'privacy.title': 'Privacy Policy',
        'privacy.description': 'Protecting your personal data is important to us',
        'privacy.last.updated': 'Last updated',
        'privacy.toc.title': 'Table of Contents',
        'privacy.data.collection': 'Data Collection',
        'privacy.data.usage': 'Data Usage',
        'privacy.data.protection': 'Data Protection',
        'privacy.cookies': 'Cookies',
        'privacy.rights': 'User Rights'
      }
    };
    
    this.init();
  }

  init() {
    this.applyLanguage(this.currentLanguage);
    this.setupEventListeners();
  }

  getStoredLanguage() {
    return localStorage.getItem('language');
  }

  setStoredLanguage(language) {
    localStorage.setItem('language', language);
  }

  applyLanguage(language) {
    this.currentLanguage = language;
    this.setStoredLanguage(language);
    this.updateLanguageElements();
    this.updateLanguageButton();
  }

  updateLanguageElements() {
    // Update elements with data-translate attribute
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
      const key = element.getAttribute('data-translate');
      const translation = this.getTranslation(key);
      if (translation) {
        element.textContent = translation;
      }
    });

    // Update common elements by class or ID
    this.updateCommonElements();
    
    // Update page-specific content
    this.updatePageContent();
  }

  updateCommonElements() {
    // Navigation elements
    const navHome = document.querySelector('a[href*="index.html"]:not([href*="converter"])');
    const navConverter = document.querySelector('a[href*="converter"]');
    const navAbout = document.querySelector('a[href*="about"]');
    const navContact = document.querySelector('a[href*="contact"]');
    
    if (navHome) navHome.textContent = this.getTranslation('nav.home');
    if (navConverter) navConverter.textContent = this.getTranslation('nav.converter');
    if (navAbout) navAbout.textContent = this.getTranslation('nav.about');
    if (navContact) navContact.textContent = this.getTranslation('nav.contact');
  }

  updatePageContent() {
    const currentPage = this.getCurrentPage();
    
    switch(currentPage) {
      case 'home':
        this.updateHomePage();
        break;
      case 'converter':
        this.updateConverterPage();
        break;
      case 'about':
        this.updateAboutPage();
        break;
      case 'contact':
        this.updateContactPage();
        break;
      case 'privacy':
        this.updatePrivacyPage();
        break;
    }
  }

  getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('converter')) return 'converter';
    if (path.includes('about')) return 'about';
    if (path.includes('contact')) return 'contact';
    if (path.includes('privacy')) return 'privacy';
    return 'home';
  }

  updateHomePage() {
    // Hero section
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroDescription = document.querySelector('.hero-description');
    const heroStartBtn = document.querySelector('.hero .btn-primary');
    const heroLearnBtn = document.querySelector('.hero .btn-secondary');
    
    if (heroTitle) heroTitle.textContent = this.getTranslation('hero.title');
    if (heroSubtitle) heroSubtitle.textContent = this.getTranslation('hero.subtitle');
    if (heroDescription) heroDescription.textContent = this.getTranslation('hero.description');
    if (heroStartBtn) heroStartBtn.textContent = this.getTranslation('hero.start');
    if (heroLearnBtn) heroLearnBtn.textContent = this.getTranslation('hero.learn');
    
    // Features section
    const featuresTitle = document.querySelector('.features .section-title');
    const featuresDescription = document.querySelector('.features .section-description');
    
    if (featuresTitle) featuresTitle.textContent = this.getTranslation('features.title');
    if (featuresDescription) featuresDescription.textContent = this.getTranslation('features.description');
    
    // Benefits section
    const benefitsTitle = document.querySelector('.benefits h2');
    if (benefitsTitle) benefitsTitle.textContent = this.getTranslation('benefits.title');
    
    // CTA section
    const ctaTitle = document.querySelector('.cta h2');
    const ctaDescription = document.querySelector('.cta p');
    const ctaButton = document.querySelector('.cta .btn-primary');
    
    if (ctaTitle) ctaTitle.textContent = this.getTranslation('cta.title');
    if (ctaDescription) ctaDescription.textContent = this.getTranslation('cta.description');
    if (ctaButton) ctaButton.textContent = this.getTranslation('cta.button');
  }

  updateConverterPage() {
    // Add converter-specific translations
    const uploadTitle = document.querySelector('.upload-content h3');
    const uploadDescription = document.querySelector('.upload-content p');
    const formatTitle = document.querySelector('.format-section .section-title');
    const formatDescription = document.querySelector('.format-section .section-description');
    
    if (uploadTitle) uploadTitle.textContent = this.getTranslation('converter.upload.title');
    if (uploadDescription) uploadDescription.textContent = this.getTranslation('converter.upload.description');
    if (formatTitle) formatTitle.textContent = this.getTranslation('converter.format.title');
    if (formatDescription) formatDescription.textContent = this.getTranslation('converter.format.description');
  }

  updateAboutPage() {
    // Add about-specific translations
    const aboutTitle = document.querySelector('.about-hero .hero-title');
    const aboutDescription = document.querySelector('.about-hero .hero-description');
    
    if (aboutTitle) aboutTitle.textContent = this.getTranslation('about.title');
    if (aboutDescription) aboutDescription.textContent = this.getTranslation('about.description');
  }

  updateContactPage() {
    // Add contact-specific translations
    const contactTitle = document.querySelector('.contact-hero .hero-title');
    const contactDescription = document.querySelector('.contact-hero .hero-description');
    
    if (contactTitle) contactTitle.textContent = this.getTranslation('contact.title');
    if (contactDescription) contactDescription.textContent = this.getTranslation('contact.description');
  }

  updatePrivacyPage() {
    // Add privacy-specific translations
    const privacyTitle = document.querySelector('.privacy-hero .hero-title');
    const privacyDescription = document.querySelector('.privacy-hero .hero-description');
    
    if (privacyTitle) privacyTitle.textContent = this.getTranslation('privacy.title');
    if (privacyDescription) privacyDescription.textContent = this.getTranslation('privacy.description');
  }

  updateLanguageButton() {
    const langBtn = document.getElementById('langBtn');
    const currentLangSpan = langBtn?.querySelector('.current-lang');
    if (currentLangSpan) {
      currentLangSpan.textContent = this.currentLanguage.toUpperCase();
    }
  }

  getTranslation(key) {
    return this.translations[this.currentLanguage]?.[key] || key;
  }

  translate(key) {
    return this.getTranslation(key);
  }

  setupEventListeners() {
    const langBtn = document.getElementById('langBtn');
    const langMenu = document.getElementById('langMenu');
    const langOptions = document.querySelectorAll('.lang-option');

    if (langBtn && langMenu) {
      langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        langMenu.classList.toggle('active');
      });

      langOptions.forEach(option => {
        option.addEventListener('click', (e) => {
          e.preventDefault();
          const language = option.getAttribute('data-lang');
          this.applyLanguage(language);
          langMenu.classList.remove('active');
        });
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!langBtn.contains(e.target) && !langMenu.contains(e.target)) {
          langMenu.classList.remove('active');
        }
      });
    }
  }

  // Get current language
  getCurrentLanguage() {
    return this.currentLanguage;
  }

  // Set language programmatically
  setLanguage(language) {
    if (['tr', 'en'].includes(language)) {
      this.applyLanguage(language);
    }
  }

  // Add new translation
  addTranslation(language, key, value) {
    if (!this.translations[language]) {
      this.translations[language] = {};
    }
    this.translations[language][key] = value;
  }

  // Get all translations for a language
  getTranslations(language) {
    return this.translations[language] || {};
  }
}

// Initialize language manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  window.languageManager = new LanguageManager();
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = LanguageManager;
}
