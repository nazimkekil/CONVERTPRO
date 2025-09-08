// PDF to Image Converter JavaScript
class PDFToImageConverter {
    constructor() {
        this.uploadArea = document.getElementById('uploadArea');
        this.fileInput = document.getElementById('fileInput');
        this.uploadBtn = document.getElementById('uploadBtn');
        this.filePreview = document.getElementById('filePreview');
        this.previewList = document.getElementById('previewList');
        this.clearFilesBtn = document.getElementById('clearFilesBtn');
        this.convertSection = document.getElementById('convertSection');
        this.convertBtn = document.getElementById('convertBtn');
        this.progressSection = document.getElementById('progressSection');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');
        this.progressDetail = document.getElementById('progressDetail');
        this.resultsSection = document.getElementById('resultsSection');
        this.resultsList = document.getElementById('resultsList');
        this.downloadAllBtn = document.getElementById('downloadAllBtn');
        this.newConversionBtn = document.getElementById('newConversionBtn');
        this.qualitySlider = document.getElementById('qualitySlider');
        this.qualityValue = document.getElementById('qualityValue');
        
        this.uploadedFiles = [];
        this.currentStep = 1;
        this.selectedFormat = 'jpg';
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateStepDisplay();
        this.setupFormatButtons();
        this.setupQualitySlider();
    }

    setupEventListeners() {
        // File input events
        this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
        this.uploadBtn.addEventListener('click', () => this.fileInput.click());
        
        // Drag and drop events
        this.uploadArea.addEventListener('dragover', (e) => this.handleDragOver(e));
        this.uploadArea.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        this.uploadArea.addEventListener('drop', (e) => this.handleDrop(e));
        
        // Clear files
        this.clearFilesBtn.addEventListener('click', () => this.clearFiles());
        
        // Convert button
        this.convertBtn.addEventListener('click', () => this.startConversion());
        
        // New conversion
        this.newConversionBtn.addEventListener('click', () => this.resetConverter());
        
        // Download button
        this.downloadAllBtn.addEventListener('click', () => this.downloadAllResults());
    }

    setupFormatButtons() {
        const formatButtons = document.querySelectorAll('.format-btn');
        formatButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                formatButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.selectedFormat = btn.dataset.format;
            });
        });
    }

    setupQualitySlider() {
        this.qualitySlider.addEventListener('input', (e) => {
            this.qualityValue.textContent = e.target.value + '%';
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
        const validFiles = files.filter(file => {
            if (file.type !== 'application/pdf') {
                this.showError('Sadece PDF dosyaları desteklenmektedir.');
                return false;
            }
            if (file.size > 50 * 1024 * 1024) { // 50MB
                this.showError('Dosya boyutu 50MB\'dan küçük olmalıdır.');
                return false;
            }
            return true;
        });

        if (validFiles.length > 0) {
            this.uploadedFiles = [...this.uploadedFiles, ...validFiles];
            this.updateFilePreview();
            this.updateStepDisplay();
        }
    }

    updateFilePreview() {
        if (this.uploadedFiles.length === 0) {
            this.filePreview.style.display = 'none';
            return;
        }

        this.filePreview.style.display = 'block';
        this.previewList.innerHTML = '';

        this.uploadedFiles.forEach((file, index) => {
            const previewItem = document.createElement('div');
            previewItem.className = 'preview-item';
            previewItem.innerHTML = `
                <div class="file-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                        <circle cx="8.5" cy="8.5" r="1.5"/>
                        <polyline points="21,15 16,10 5,21"/>
                    </svg>
                </div>
                <div class="file-details">
                    <div class="file-name">${file.name}</div>
                    <div class="file-size">${this.formatFileSize(file.size)}</div>
                </div>
                <button class="remove-file" onclick="pdfToImageConverter.removeFile(${index})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            `;
            this.previewList.appendChild(previewItem);
        });
    }

    removeFile(index) {
        this.uploadedFiles.splice(index, 1);
        this.updateFilePreview();
        this.updateStepDisplay();
    }

    clearFiles() {
        this.uploadedFiles = [];
        this.fileInput.value = '';
        this.updateFilePreview();
        this.updateStepDisplay();
    }

    updateStepDisplay() {
        // Update step indicators
        document.querySelectorAll('.step-item').forEach((step, index) => {
            step.classList.remove('active');
            if (index + 1 <= this.currentStep) {
                step.classList.add('active');
            }
        });

        // Show/hide sections based on current step
        if (this.uploadedFiles.length > 0) {
            this.convertSection.style.display = 'block';
            this.currentStep = 2;
        } else {
            this.convertSection.style.display = 'none';
            this.currentStep = 1;
        }

        this.progressSection.style.display = 'none';
        this.resultsSection.style.display = 'none';
    }

    async startConversion() {
        if (this.uploadedFiles.length === 0) {
            this.showError('Lütfen önce bir PDF dosyası yükleyin.');
            return;
        }

        this.currentStep = 2;
        this.updateStepDisplay();
        this.showProgress();

        try {
            const options = {
                format: this.selectedFormat,
                quality: parseInt(this.qualitySlider.value),
                allPages: document.getElementById('allPages').checked,
                highResolution: document.getElementById('highResolution').checked,
                compressImages: document.getElementById('compressImages').checked
            };

            // Simulate conversion process
            await this.simulateConversion(options);
            
            this.currentStep = 3;
            this.updateStepDisplay();
            this.showResults();
        } catch (error) {
            this.showError('Dönüştürme sırasında bir hata oluştu: ' + error.message);
        }
    }

    async simulateConversion(options) {
        const totalSteps = 6;
        
        for (let i = 0; i < totalSteps; i++) {
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            const progress = ((i + 1) / totalSteps) * 100;
            this.updateProgress(progress, this.getProgressMessage(i + 1));
        }
    }

    getProgressMessage(step) {
        const messages = [
            'PDF dosyası analiz ediliyor...',
            'Sayfalar ayrıştırılıyor...',
            'Resim formatına dönüştürülüyor...',
            'Kalite ayarları uygulanıyor...',
            'Resimler optimize ediliyor...',
            'Dönüştürme tamamlanıyor...'
        ];
        return messages[step - 1] || 'İşlem devam ediyor...';
    }

    updateProgress(percentage, message) {
        this.progressFill.style.width = `${percentage}%`;
        this.progressText.textContent = message;
        this.progressDetail.textContent = `%${Math.round(percentage)} tamamlandı`;
    }

    showProgress() {
        this.progressSection.style.display = 'block';
        this.convertSection.style.display = 'none';
    }

    showResults() {
        this.progressSection.style.display = 'none';
        this.resultsSection.style.display = 'block';
        this.generateResults();
    }

    generateResults() {
        this.resultsList.innerHTML = '';
        
        this.uploadedFiles.forEach((file, index) => {
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';
            resultItem.innerHTML = `
                <div class="result-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                        <circle cx="8.5" cy="8.5" r="1.5"/>
                        <polyline points="21,15 16,10 5,21"/>
                    </svg>
                </div>
                <div class="result-details">
                    <div class="result-name">${file.name.replace('.pdf', `_page_1.${this.selectedFormat}`)}</div>
                    <div class="result-status">Başarıyla dönüştürüldü</div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="pdfToImageConverter.downloadSingleFile(${index})">
                    İndir
                </button>
            `;
            this.resultsList.appendChild(resultItem);
        });
    }

    downloadAllResults() {
        // Simulate download
        this.uploadedFiles.forEach((file, index) => {
            this.downloadSingleFile(index);
        });
    }

    downloadSingleFile(index) {
        const file = this.uploadedFiles[index];
        const fileName = file.name.replace('.pdf', `_page_1.${this.selectedFormat}`);
        
        // Create a simple text file as demo (in real app, this would be the converted image file)
        const content = `Bu dosya "${file.name}" PDF dosyasından dönüştürülmüştür.\n\nDönüştürme tarihi: ${new Date().toLocaleString('tr-TR')}\nFormat: ${this.selectedFormat.toUpperCase()}\nKalite: ${this.qualitySlider.value}%\n\nBu bir demo dosyasıdır. Gerçek uygulamada bu dosya resim formatında olacaktır.`;
        
        const mimeType = this.selectedFormat === 'jpg' ? 'image/jpeg' : 'image/png';
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    resetConverter() {
        this.uploadedFiles = [];
        this.fileInput.value = '';
        this.currentStep = 1;
        this.updateFilePreview();
        this.updateStepDisplay();
    }

    showError(message) {
        // Create error notification
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-notification';
        errorDiv.innerHTML = `
            <div class="error-content">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="15" y1="9" x2="9" y2="15"/>
                    <line x1="9" y1="9" x2="15" y2="15"/>
                </svg>
                <span>${message}</span>
            </div>
        `;
        
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            errorDiv.remove();
        }, 5000);
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }
}

// Initialize converter when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.pdfToImageConverter = new PDFToImageConverter();
});

// Add error notification styles
const errorStyles = `
.error-notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--error-color);
    color: white;
    padding: var(--spacing-md) var(--spacing-lg);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
    z-index: 1000;
    animation: slideInRight 0.3s ease;
}

.error-content {
    display: flex;
    align-items: center;
    gap: var(--spacing-sm);
}

.error-content svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
}

@keyframes slideInRight {
    from {
        transform: translateX(100%);
        opacity: 0;
    }
    to {
        transform: translateX(0);
        opacity: 1;
    }
}
`;

// Add styles to head
const styleSheet = document.createElement('style');
styleSheet.textContent = errorStyles;
document.head.appendChild(styleSheet);
