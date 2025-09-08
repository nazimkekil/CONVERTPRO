/**
 * PDF Converter JavaScript
 * Handles file upload, format selection, conversion simulation, and download
 */

class PDFConverter {
    constructor() {
        this.selectedFiles = [];
        this.selectedFormat = null;
        this.isConverting = false;
        
        this.initializeElements();
        this.bindEvents();
        this.initializeUI();
    }

    initializeElements() {
        // Upload elements
        this.uploadArea = document.getElementById('uploadArea');
        this.fileInput = document.getElementById('fileInput');
        this.uploadBtn = document.getElementById('uploadBtn');
        
        // Format selection elements
        this.formatSelection = document.getElementById('formatSelection');
        this.formatOptions = document.querySelectorAll('.format-option');
        
        // Convert elements
        this.convertSection = document.getElementById('convertSection');
        this.convertBtn = document.getElementById('convertBtn');
        
        // Progress elements
        this.progressSection = document.getElementById('progressSection');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');
        
        // Results elements
        this.resultsSection = document.getElementById('resultsSection');
        this.resultsList = document.getElementById('resultsList');
        this.downloadAllBtn = document.getElementById('downloadAllBtn');
        this.newConversionBtn = document.getElementById('newConversionBtn');
    }

    bindEvents() {
        // Upload events
        this.uploadArea.addEventListener('click', () => this.fileInput.click());
        this.uploadBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.fileInput.click();
        });
        this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
        
        // Drag and drop events
        this.uploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.uploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.uploadArea.addEventListener('drop', (e) => this.handleDrop(e));
        
        // Format selection events
        this.formatOptions.forEach(option => {
            option.addEventListener('click', () => this.selectFormat(option));
        });
        
        // Convert events
        this.convertBtn.addEventListener('click', () => this.startConversion());
        
        // Results events
        this.downloadAllBtn.addEventListener('click', () => this.downloadAll());
        this.newConversionBtn.addEventListener('click', () => this.resetConverter());
    }

    initializeUI() {
        // Add fade-in animation to main sections
        this.uploadArea.classList.add('fade-in');
        
        // Initialize tooltips or other UI enhancements
        this.initializeTooltips();
    }

    initializeTooltips() {
        // Add hover effects and tooltips for format options
        this.formatOptions.forEach(option => {
            const format = option.dataset.format;
            const formatNames = {
                'docx': 'Microsoft Word Document',
                'xlsx': 'Microsoft Excel Spreadsheet',
                'pptx': 'Microsoft PowerPoint Presentation',
                'jpg': 'JPEG Image',
                'png': 'PNG Image',
                'txt': 'Plain Text File'
            };
            
            option.title = formatNames[format] || format.toUpperCase();
        });
    }

    handleFileSelect(event) {
        const files = Array.from(event.target.files);
        this.processFiles(files);
    }

    handleDragOver(event) {
        event.preventDefault();
        this.uploadArea.classList.add('dragover');
    }

    handleDragLeave(event) {
        event.preventDefault();
        this.uploadArea.classList.remove('dragover');
    }

    handleDrop(event) {
        event.preventDefault();
        this.uploadArea.classList.remove('dragover');
        
        const files = Array.from(event.dataTransfer.files);
        this.processFiles(files);
    }

    processFiles(files) {
        // Filter PDF files only
        const pdfFiles = files.filter(file => file.type === 'application/pdf');
        
        if (pdfFiles.length === 0) {
            this.showNotification('Lütfen sadece PDF dosyaları seçin.', 'error');
            return;
        }
        
        if (pdfFiles.length !== files.length) {
            this.showNotification(`${files.length - pdfFiles.length} dosya PDF formatında değil ve atlandı.`, 'warning');
        }
        
        this.selectedFiles = pdfFiles;
        this.updateUploadArea();
        this.showFormatSelection();
    }

    updateUploadArea() {
        const fileCount = this.selectedFiles.length;
        const uploadContent = this.uploadArea.querySelector('.upload-content');
        
        if (fileCount > 0) {
            uploadContent.innerHTML = `
                <div class="upload-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14,2 14,8 20,8"/>
                        <line x1="16" y1="13" x2="8" y2="13"/>
                        <line x1="16" y1="17" x2="8" y2="17"/>
                        <polyline points="10,9 9,9 8,9"/>
                    </svg>
                </div>
                <h3 class="upload-title">${fileCount} PDF Dosyası Seçildi</h3>
                <p class="upload-description">
                    ${fileCount === 1 ? 'Dosya' : 'Dosyalar'} başarıyla yüklendi. Şimdi çıktı formatını seçin.
                </p>
                <div class="file-list">
                    ${this.selectedFiles.map(file => `
                        <div class="file-item">
                            <span class="file-name">${file.name}</span>
                            <span class="file-size">${this.formatFileSize(file.size)}</span>
                        </div>
                    `).join('')}
                </div>
                <button class="btn btn-secondary upload-btn" id="changeFilesBtn">
                    <span>Dosyaları Değiştir</span>
                </button>
            `;
            
            // Re-bind the change files button
            const changeFilesBtn = document.getElementById('changeFilesBtn');
            changeFilesBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.fileInput.click();
            });
        }
    }

    showFormatSelection() {
        this.formatSelection.style.display = 'block';
        this.formatSelection.classList.add('slide-up');
    }

    selectFormat(option) {
        // Remove previous selection
        this.formatOptions.forEach(opt => opt.classList.remove('selected'));
        
        // Add selection to clicked option
        option.classList.add('selected');
        this.selectedFormat = option.dataset.format;
        
        // Show convert button
        this.convertSection.style.display = 'block';
        this.convertSection.classList.add('slide-up');
        
        // Update convert button text
        const formatNames = {
            'docx': 'Word',
            'xlsx': 'Excel',
            'pptx': 'PowerPoint',
            'jpg': 'JPG',
            'png': 'PNG',
            'txt': 'TXT'
        };
        
        const formatName = formatNames[this.selectedFormat] || this.selectedFormat.toUpperCase();
        this.convertBtn.querySelector('span').textContent = `${formatName} Formatına Dönüştür`;
    }

    async startConversion() {
        if (this.isConverting) return;
        
        this.isConverting = true;
        this.convertBtn.classList.add('loading');
        this.convertBtn.disabled = true;
        
        // Hide convert section and show progress
        this.convertSection.style.display = 'none';
        this.progressSection.style.display = 'block';
        this.progressSection.classList.add('slide-up');
        
        // Simulate conversion progress
        await this.simulateConversion();
        
        // Show results
        this.showResults();
    }

    async simulateConversion() {
        const totalFiles = this.selectedFiles.length;
        const progressSteps = [
            { progress: 20, text: 'Dosyalar analiz ediliyor...' },
            { progress: 40, text: 'Format dönüştürme başlatılıyor...' },
            { progress: 60, text: 'İçerik işleniyor...' },
            { progress: 80, text: 'Son kontroller yapılıyor...' },
            { progress: 100, text: 'Dönüştürme tamamlandı!' }
        ];
        
        for (let i = 0; i < progressSteps.length; i++) {
            const step = progressSteps[i];
            
            // Update progress bar
            this.progressFill.style.width = `${step.progress}%`;
            this.progressText.textContent = step.text;
            
            // Wait for animation
            await this.delay(800);
        }
    }

    showResults() {
        this.progressSection.style.display = 'none';
        this.resultsSection.style.display = 'block';
        this.resultsSection.classList.add('slide-up');
        
        // Generate result items
        this.resultsList.innerHTML = this.selectedFiles.map((file, index) => {
            const formatNames = {
                'docx': 'Word Document',
                'xlsx': 'Excel Spreadsheet',
                'pptx': 'PowerPoint Presentation',
                'jpg': 'JPEG Image',
                'png': 'PNG Image',
                'txt': 'Text File'
            };
            
            const formatName = formatNames[this.selectedFormat] || this.selectedFormat.toUpperCase();
            const outputFileName = file.name.replace('.pdf', `.${this.selectedFormat}`);
            
            return `
                <div class="result-item">
                    <div class="result-info">
                        <div class="result-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                                <polyline points="14,2 14,8 20,8"/>
                                <line x1="16" y1="13" x2="8" y2="13"/>
                                <line x1="16" y1="17" x2="8" y2="17"/>
                                <polyline points="10,9 9,9 8,9"/>
                            </svg>
                        </div>
                        <div class="result-details">
                            <h4>${outputFileName}</h4>
                            <p>${formatName} • ${this.formatFileSize(file.size)}</p>
                        </div>
                    </div>
                    <button class="btn btn-primary download-btn" onclick="converter.downloadFile('${outputFileName}', ${index})">
                        <span>İndir</span>
                        <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                            <polyline points="7,10 12,15 17,10"/>
                            <line x1="12" y1="15" x2="12" y2="3"/>
                        </svg>
                    </button>
                </div>
            `;
        }).join('');
        
        // Reset convert button
        this.convertBtn.classList.remove('loading');
        this.convertBtn.disabled = false;
        this.isConverting = false;
    }

    downloadFile(fileName, fileIndex) {
        // Simulate file download
        this.showNotification(`${fileName} indiriliyor...`, 'success');
        
        // Create a mock download link
        const link = document.createElement('a');
        link.href = '#'; // In a real app, this would be the actual file URL
        link.download = fileName;
        link.click();
        
        // Show success message
        setTimeout(() => {
            this.showNotification(`${fileName} başarıyla indirildi!`, 'success');
        }, 1000);
    }

    downloadAll() {
        this.showNotification('Tüm dosyalar indiriliyor...', 'success');
        
        // Simulate downloading all files
        this.selectedFiles.forEach((file, index) => {
            setTimeout(() => {
                const outputFileName = file.name.replace('.pdf', `.${this.selectedFormat}`);
                this.downloadFile(outputFileName, index);
            }, index * 500);
        });
    }

    resetConverter() {
        // Reset all state
        this.selectedFiles = [];
        this.selectedFormat = null;
        this.isConverting = false;
        
        // Reset UI
        this.formatSelection.style.display = 'none';
        this.convertSection.style.display = 'none';
        this.progressSection.style.display = 'none';
        this.resultsSection.style.display = 'none';
        
        // Reset file input
        this.fileInput.value = '';
        
        // Reset upload area
        const uploadContent = this.uploadArea.querySelector('.upload-content');
        uploadContent.innerHTML = `
            <div class="upload-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="7,10 12,15 17,10"/>
                    <line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
            </div>
            <h3 class="upload-title">PDF Dosyanızı Yükleyin</h3>
            <p class="upload-description">
                Dosyanızı buraya sürükleyip bırakın veya seçmek için tıklayın
            </p>
            <input type="file" id="fileInput" accept=".pdf" multiple>
            <button class="btn btn-primary upload-btn" id="uploadBtn">
                <span>Dosya Seç</span>
            </button>
        `;
        
        // Re-bind events
        this.bindEvents();
        
        this.showNotification('Yeni dönüştürme için hazır!', 'info');
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 5000);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        });
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize converter when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.converter = new PDFConverter();
});

// Add notification styles
const notificationStyles = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--bg-card);
        border: 1px solid var(--border-primary);
        border-radius: var(--radius-lg);
        padding: var(--spacing-md);
        box-shadow: var(--shadow-lg);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 400px;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--spacing-md);
    }
    
    .notification-message {
        color: var(--text-primary);
        font-weight: 500;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: var(--text-secondary);
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: var(--radius-sm);
        transition: all 0.2s ease;
    }
    
    .notification-close:hover {
        background: var(--bg-hover);
        color: var(--text-primary);
    }
    
    .notification-success {
        border-left: 4px solid var(--success-color);
    }
    
    .notification-error {
        border-left: 4px solid var(--error-color);
    }
    
    .notification-warning {
        border-left: 4px solid var(--warning-color);
    }
    
    .notification-info {
        border-left: 4px solid var(--accent-primary);
    }
`;

// Add styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

