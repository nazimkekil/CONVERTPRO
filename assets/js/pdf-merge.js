// PDF Merge Converter JavaScript
class PDFMergeConverter {
    constructor() {
        this.uploadArea = document.getElementById('uploadArea');
        this.fileInput = document.getElementById('fileInput');
        this.uploadBtn = document.getElementById('uploadBtn');
        this.fileList = document.getElementById('fileList');
        this.sortableList = document.getElementById('sortableList');
        this.clearFilesBtn = document.getElementById('clearFilesBtn');
        this.convertSection = document.getElementById('convertSection');
        this.convertBtn = document.getElementById('convertBtn');
        this.progressSection = document.getElementById('progressSection');
        this.progressFill = document.getElementById('progressFill');
        this.progressText = document.getElementById('progressText');
        this.progressDetail = document.getElementById('progressDetail');
        this.resultsSection = document.getElementById('resultsSection');
        this.mergedCount = document.getElementById('mergedCount');
        this.totalPages = document.getElementById('totalPages');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.newMergeBtn = document.getElementById('newMergeBtn');
        
        this.uploadedFiles = [];
        this.currentStep = 1;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateStepDisplay();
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
        this.convertBtn.addEventListener('click', () => this.startMerge());
        
        // New merge
        this.newMergeBtn.addEventListener('click', () => this.resetConverter());
        
        // Download button
        this.downloadBtn.addEventListener('click', () => this.downloadMergedFile());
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
            this.updateFileList();
            this.updateStepDisplay();
        }
    }

    updateFileList() {
        if (this.uploadedFiles.length === 0) {
            this.fileList.style.display = 'none';
            return;
        }

        this.fileList.style.display = 'block';
        this.sortableList.innerHTML = '';

        this.uploadedFiles.forEach((file, index) => {
            const fileItem = document.createElement('div');
            fileItem.className = 'file-item';
            fileItem.draggable = true;
            fileItem.dataset.index = index;
            fileItem.innerHTML = `
                <div class="drag-handle">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <line x1="3" y1="6" x2="21" y2="6"/>
                        <line x1="3" y1="12" x2="21" y2="12"/>
                        <line x1="3" y1="18" x2="21" y2="18"/>
                    </svg>
                </div>
                <div class="file-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                        <polyline points="14,2 14,8 20,8"/>
                    </svg>
                </div>
                <div class="file-details">
                    <div class="file-name">${file.name}</div>
                    <div class="file-size">${this.formatFileSize(file.size)}</div>
                </div>
                <div class="file-order">${index + 1}</div>
                <button class="remove-file" onclick="pdfMergeConverter.removeFile(${index})">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            `;
            
            // Add drag and drop functionality
            this.setupDragAndDrop(fileItem);
            this.sortableList.appendChild(fileItem);
        });
    }

    setupDragAndDrop(item) {
        item.addEventListener('dragstart', (e) => {
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/html', item.outerHTML);
            item.classList.add('dragging');
        });

        item.addEventListener('dragend', (e) => {
            item.classList.remove('dragging');
        });

        item.addEventListener('dragover', (e) => {
            e.preventDefault();
            e.dataTransfer.dropEffect = 'move';
        });

        item.addEventListener('drop', (e) => {
            e.preventDefault();
            const draggedIndex = parseInt(e.dataTransfer.getData('text/html').match(/data-index="(\d+)"/)[1]);
            const targetIndex = parseInt(item.dataset.index);
            
            if (draggedIndex !== targetIndex) {
                this.reorderFiles(draggedIndex, targetIndex);
            }
        });
    }

    reorderFiles(fromIndex, toIndex) {
        const file = this.uploadedFiles.splice(fromIndex, 1)[0];
        this.uploadedFiles.splice(toIndex, 0, file);
        this.updateFileList();
    }

    removeFile(index) {
        this.uploadedFiles.splice(index, 1);
        this.updateFileList();
        this.updateStepDisplay();
    }

    clearFiles() {
        this.uploadedFiles = [];
        this.fileInput.value = '';
        this.updateFileList();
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

    async startMerge() {
        if (this.uploadedFiles.length < 2) {
            this.showError('En az 2 PDF dosyası seçmelisiniz.');
            return;
        }

        this.currentStep = 3;
        this.updateStepDisplay();
        this.showProgress();

        try {
            const options = {
                optimizeSize: document.getElementById('optimizeSize').checked,
                preserveBookmarks: document.getElementById('preserveBookmarks').checked,
                preserveAnnotations: document.getElementById('preserveAnnotations').checked
            };

            // Simulate merge process
            await this.simulateMerge(options);
            
            this.showResults();
        } catch (error) {
            this.showError('Birleştirme sırasında bir hata oluştu: ' + error.message);
        }
    }

    async simulateMerge(options) {
        const totalSteps = 5;
        
        for (let i = 0; i < totalSteps; i++) {
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            const progress = ((i + 1) / totalSteps) * 100;
            this.updateProgress(progress, this.getProgressMessage(i + 1));
        }
    }

    getProgressMessage(step) {
        const messages = [
            'PDF dosyaları analiz ediliyor...',
            'Sayfalar birleştiriliyor...',
            'Optimizasyon uygulanıyor...',
            'Yer imleri işleniyor...',
            'Birleştirme tamamlanıyor...'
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
        
        // Update result info
        this.mergedCount.textContent = this.uploadedFiles.length;
        this.totalPages.textContent = this.uploadedFiles.length * 5; // Simulate page count
    }

    downloadMergedFile() {
        const fileName = `merged_${new Date().toISOString().split('T')[0]}.pdf`;
        
        // Create a simple text file as demo (in real app, this would be the merged PDF file)
        const content = `Bu dosya ${this.uploadedFiles.length} PDF dosyasının birleştirilmiş halidir.\n\nBirleştirme tarihi: ${new Date().toLocaleString('tr-TR')}\n\nBirleştirilen dosyalar:\n${this.uploadedFiles.map((file, index) => `${index + 1}. ${file.name}`).join('\n')}\n\nBu bir demo dosyasıdır. Gerçek uygulamada bu dosya PDF formatında olacaktır.`;
        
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
        this.updateFileList();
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
    window.pdfMergeConverter = new PDFMergeConverter();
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
