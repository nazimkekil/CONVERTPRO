# PDF Converter Pro

Profesyonel, çok sayfalı PDF dönüştürücü web uygulaması. HTML, CSS ve JavaScript ile geliştirilmiş, masaüstü ve mobil için tamamen responsive, premium, pürüzsüz ve kullanıcı dostu arayüze sahip.

## 🚀 Özellikler

### 🎨 Tema ve Dil Desteği
- **Tema Değiştirici**: Apple tarzı switch (Açık/Koyu)
- **Dil Seçici**: 🌐 küre ikonu ile TR/EN menüsü, varsayılan dil Türkçe

### 📄 Sayfa Yapısı
Her özellik/bölümün kendi sayfası vardır:
- `/index.html` → Ana sayfa
- `/about/index.html` → Hakkımızda
- `/contact/index.html` → İletişim formu
- `/converter/index.html` → PDF dönüştürme (Yükle, Dönüştür, İndir)
- `/privacy/index.html` → Gizlilik Politikası

### 🔄 PDF Dönüştürme İşlevselliği
- **Çoklu Format Desteği**: DOC, DOCX, XLS, XLSX, PPT, PPTX, JPG, PNG
- **Sürükle & Bırak**: Dosya yükleme desteği
- **Geleneksel Yükleme**: Alternatif dosya seçme
- **Önizleme Alanı**: Yüklenen dosyaları görüntüleme
- **İlerleme Çubuğu**: Dönüştürme sürecini takip etme
- **Başarı/Hata Mesajları**: Net geri bildirim
- **Sayfa Seçimi**: İsteğe bağlı sayfa seçimi
- **Toplu Dönüştürme**: Birden fazla format dönüştürme
- **Toplu İndirme**: ZIP dosyası olarak indirme

### 🎨 Tasarım / UI Geliştirmeleri
- **Modern Görünüm**: Pürüzsüz geçişler, hover efektleri, ince animasyonlar
- **Tema Uyumlu Renkler**: Sade siyah metin yerine uygun renkler
- **Özellik Kartları**: Ana sayfada desteklenen formatları gösterme
- **Sosyal Medya Linkleri**: Footer'da hızlı navigasyon
- **Modern Fontlar**: Okunabilir, başlıklar hafif kalın, gövde metni basit
- **Mobil Uyumluluk**: Dokunmatik butonlar ve responsive düzen

### 📱 Ek Sayfalar / Özellikler
- **Hakkımızda**: Şirket/platform bilgisi, isteğe bağlı zaman çizelgesi
- **İletişim**: Ad, E-posta, Mesaj formu ile gönder butonu
- **Gizlilik Politikası**: Veri işleme, PDF'lerin sunucuda saklanmaması, çerezler/analitik bilgiler, kullanıcı hakları
- **Son Dönüştürmeler**: İsteğe bağlı kullanıcıların son dönüştürülen dosyalarını gösterme

## 🛠️ Teknik Özellikler

### 📁 Kod Organizasyonu
- **Ayrı JS Modülleri**: upload.js, convert.js, download.js, ui.js
- **Ayrı CSS Modülleri**: theme.css, layout.css, components.css
- **Sayfa Bazlı Dahil Etme**: Her sayfa sadece gerekli JS ve CSS'i içerir
- **Kök Seviye CSS Değişkenleri**: Tema renkleri için kolay değiştirme

### 🎯 Genel Yönergeler
- **Saf HTML, CSS, JS**: Backend framework'leri yok
- **Modüler, Temiz ve Okunabilir Kod**: Yorumlar ve net isimlendirme
- **Pürüzsüz, Minimal Hata Deneyimi**: Kullanıcı dostu
- **Yaratıcı Geliştirmeler**: Daha iyi etkileşim için teşvik edilir

## 📂 Proje Yapısı

```
convertxx/
├── index.html                 # Ana sayfa
├── about/
│   └── index.html            # Hakkımızda sayfası
├── contact/
│   └── index.html            # İletişim sayfası
├── converter/
│   └── index.html            # Dönüştürücü sayfası
├── privacy/
│   └── index.html            # Gizlilik politikası
├── assets/
│   ├── css/
│   │   ├── theme.css         # Tema sistemi
│   │   ├── layout.css        # Düzen stilleri
│   │   ├── components.css    # Bileşen stilleri
│   │   └── converter.css     # Dönüştürücü özel stilleri
│   └── js/
│       ├── theme.js          # Tema yönetimi
│       ├── language.js       # Dil yönetimi
│       ├── ui.js             # UI geliştirmeleri
│       ├── upload.js         # Dosya yükleme
│       ├── convert.js        # Dönüştürme mantığı
│       ├── download.js       # İndirme yönetimi
│       ├── converter.js      # Ana dönüştürücü kontrolcüsü
│       ├── about.js          # Hakkımızda sayfası
│       ├── contact.js        # İletişim sayfası
│       └── privacy.js        # Gizlilik sayfası
└── README.md                 # Bu dosya
```

## 🚀 Kurulum ve Kullanım

1. **Projeyi İndirin**: Tüm dosyaları yerel bilgisayarınıza indirin
2. **Web Sunucusu**: Dosyaları bir web sunucusunda barındırın (örn: Live Server, XAMPP, WAMP)
3. **Tarayıcıda Açın**: `index.html` dosyasını tarayıcınızda açın
4. **Kullanmaya Başlayın**: PDF dosyalarınızı dönüştürmeye başlayın!

## 🌟 Öne Çıkan Özellikler

### 🎨 Modern UI/UX
- Apple tarzı tema değiştirici
- Pürüzsüz animasyonlar ve geçişler
- Responsive tasarım
- Kullanıcı dostu arayüz

### 🔒 Güvenlik
- Dosyalar sunucuda saklanmaz
- SSL/TLS şifreleme
- KVKK ve GDPR uyumlu
- Gizlilik odaklı tasarım

### ⚡ Performans
- Hızlı dönüştürme algoritmaları
- Optimize edilmiş kod
- Minimal bağımlılık
- Hızlı yükleme süreleri

### 📱 Mobil Uyumluluk
- Responsive tasarım
- Dokunmatik optimizasyon
- Mobil cihazlarda mükemmel çalışma
- Cross-platform uyumluluk

## 🛡️ Güvenlik ve Gizlilik

- **Veri Güvenliği**: Yüklenen dosyalar işlem sonrası otomatik silinir
- **Gizlilik Politikası**: KVKK ve GDPR uyumlu
- **Güvenli İletişim**: SSL/TLS şifreleme
- **Çerez Yönetimi**: Kullanıcı kontrolünde

## 📞 Destek

Herhangi bir sorunuz veya öneriniz için:
- **E-posta**: info@pdfconverterpro.com
- **Telefon**: +90 (212) 555 0123
- **İletişim Formu**: [İletişim Sayfası](contact/index.html)

## 📄 Lisans

© 2024 PDF Converter Pro. Tüm hakları saklıdır.

---

**Not**: Bu proje demo amaçlıdır. Gerçek PDF dönüştürme işlemleri için profesyonel kütüphaneler (PDF.js, PDF-lib, vb.) kullanılmalıdır.
