// PDF Compress Converter JavaScript
class PDFCompressConverter {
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
        this.originalSize = document.getElementById('originalSize');
        this.compressedSize = document.getElementById('compressedSize');
        this.savings = document.getElementById('savings');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.newCompressionBtn = document.getElementById('newCompressionBtn');
        
        this.uploadedFiles = [];
        this.currentStep = 1;
        this.compressionLevel = 'low';
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateStepDisplay();
        this.setupCompressionButtons();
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
        this.convertBtn.addEventListener('click', () => this.startCompression());
        
        // New compression
        this.newCompressionBtn.addEventListener('click', () => this.resetConverter());
        
        // Download button
        this.downloadBtn.addEventListener('click', () => this.downloadCompressedFile());
    }

    setupCompressionButtons() {
        const compressionButtons = document.querySelectorAll('.compression-btn');
        compressionButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                compressionButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.compressionLevel = btn.dataset.level;
            });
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
            if (file.size > 100 * 1024 * 1024) { // 100MB
                this.showError('Dosya boyutu 100MB\'dan küçük olmalıdır.');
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
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                    </svg>
                </div>
                <div class="file-details">
                    <div class="file-name">${file.name}</div>
                    <div class="file-size">${this.formatFileSize(file.size)}</div>
                </div>
                <button class="remove-file" onclick="pdfCompressConverter.removeFile(${index})">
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

    async startCompression() {
        if (this.uploadedFiles.length === 0) {
            this.showError('Lütfen önce bir PDF dosyası yükleyin.');
            return;
        }

        this.currentStep = 3;
        this.updateStepDisplay();
        this.showProgress();

        try {
            const options = {
                level: this.compressionLevel,
                optimizeImages: document.getElementById('optimizeImages').checked,
                removeMetadata: document.getElementById('removeMetadata').checked,
                compressFonts: document.getElementById('compressFonts').checked,
                removeUnusedObjects: document.getElementById('removeUnusedObjects').checked
            };

            // Simulate compression process
            await this.simulateCompression(options);
            
            this.showResults();
        } catch (error) {
            this.showError('Sıkıştırma sırasında bir hata oluştu: ' + error.message);
        }
    }

    async simulateCompression(options) {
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
            'Resimler optimize ediliyor...',
            'Meta veriler işleniyor...',
            'Fontlar sıkıştırılıyor...',
            'Kullanılmayan nesneler kaldırılıyor...',
            'Sıkıştırma tamamlanıyor...'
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
        this.updateCompressionStats();
    }

    updateCompressionStats() {
        const totalOriginalSize = this.uploadedFiles.reduce((sum, file) => sum + file.size, 0);
        const compressionRatio = this.getCompressionRatio();
        const compressedSize = Math.round(totalOriginalSize * compressionRatio);
        const savingsPercent = Math.round((1 - compressionRatio) * 100);
        
        this.originalSize.textContent = this.formatFileSize(totalOriginalSize);
        this.compressedSize.textContent = this.formatFileSize(compressedSize);
        this.savings.textContent = `%${savingsPercent}`;
    }

    getCompressionRatio() {
        switch (this.compressionLevel) {
            case 'low':
                return 0.8; // 20% compression
            case 'medium':
                return 0.6; // 40% compression
            case 'high':
                return 0.3; // 70% compression
            default:
                return 0.8;
        }
    }

    downloadCompressedFile() {
        const file = this.uploadedFiles[0];
        const fileName = file.name.replace('.pdf', '_compressed.pdf');
        
        // Create a simple text file as demo (in real app, this would be the compressed PDF file)
        const content = `Bu dosya "${file.name}" PDF dosyasının sıkıştırılmış halidir.\n\nSıkıştırma tarihi: ${new Date().toLocaleString('tr-TR')}\nSıkıştırma seviyesi: ${this.compressionLevel}\nOrijinal boyut: ${this.formatFileSize(file.size)}\nSıkıştırılmış boyut: ${this.compressedSize.textContent}\nTasarruf: ${this.savings.textContent}\n\nBu bir demo dosyasıdır. Gerçek uygulamada bu dosya sıkıştırılmış PDF formatında olacaktır.`;
        
        const blob = new Blob([content], { type: 'application/pdf' });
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
    window.pdfCompressConverter = new PDFCompressConverter();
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
