# 🧠 Scalp Risk — OCR-Based Scalp Health Analysis Platform

A full-stack web application that analyzes scalp health risk levels from uploaded documents using OCR technology. Built with Laravel, Inertia.js, and React.

![Laravel](https://img.shields.io/badge/Laravel-11-FF2D20?style=flat&logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=black)
![Inertia.js](https://img.shields.io/badge/Inertia.js-1.0-9553E9?style=flat)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38BDF8?style=flat&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green?style=flat)

---

## ✨ Features

- 📄 **OCR Document Reader** — Upload images or PDFs (JPG, PNG, TIFF, BMP, PDF) and extract text automatically using Tesseract OCR
- 🔬 **Risk Analyzer Engine** — Keyword-based scoring system that classifies scalp health into Low / Medium / High risk levels
- 📊 **User Dashboard** — Visual risk distribution chart, recent scan history, and stats overview
- 🗂️ **Scan History** — Full paginated history of all scans with status tracking
- 🔐 **Authentication** — Register, login, and session management
- 🛡️ **Admin Panel** — User management, activity monitoring, toggle admin/active status
- 📱 **Responsive UI** — Clean, mobile-friendly interface built with Tailwind CSS

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Backend | PHP 8.2, Laravel 11 |
| Frontend | React 18, Inertia.js, Tailwind CSS |
| OCR Engine | Tesseract OCR (open source, free) |
| Database | MySQL / PostgreSQL |
| Cache & Queue | Redis |
| CI/CD | GitHub Actions |
| Deployment | Docker, Platform.sh / DigitalOcean |
| Charts | Recharts |

---

## 📸 Screenshots

> Dashboard — Risk overview with pie chart and recent scans

> Scan Upload — Drag & drop file uploader with preview

> Scan Result — Risk score bar, detected factors, and extracted OCR text

> Admin Panel — User management with scan statistics

---

## 🚀 Getting Started

### Requirements

- PHP 8.2+
- Composer
- Node.js 18+
- MySQL or PostgreSQL
- Redis
- Tesseract OCR installed on your system

### Install Tesseract

**Ubuntu/Debian:**
```bash
sudo apt-get install tesseract-ocr
```

**macOS:**
```bash
brew install tesseract
```

**Windows:**
Download installer from [UB Mannheim](https://github.com/UB-Mannheim/tesseract/wiki)

---

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/ariefeko/scalp-risk.git
cd scalp-risk
```

**2. Install PHP dependencies**
```bash
composer install
```

**3. Install Node dependencies**
```bash
npm install
```

**4. Setup environment**
```bash
cp .env.example .env
php artisan key:generate
```

**5. Configure your `.env`**
```env
DB_CONNECTION=mysql
DB_DATABASE=scalp_risk
DB_USERNAME=your_username
DB_PASSWORD=your_password

TESSERACT_PATH=tesseract
```

**6. Run migrations & seeders**
```bash
php artisan migrate --seed
```

**7. Build frontend assets**
```bash
npm run build
```

**8. Start the server**
```bash
php artisan serve
```

Visit `http://localhost:8000` — done! 🎉

---

### Default Admin Account

After seeding, login with:
```
Email:    admin@scalprisk.com
Password: password
```

---

## ⚙️ How It Works

```
User uploads image/PDF
        ↓
Tesseract OCR extracts text
        ↓
Risk Analyzer scans for keywords
        ↓
Score calculated (0–100)
        ↓
Risk Level assigned: Low / Medium / High
        ↓
Result saved to database + shown on dashboard
```

**Risk scoring logic:**
- High-risk keywords (e.g. alopecia, psoriasis, lesion) → +25 points each
- Medium-risk keywords (e.g. dandruff, thinning, itching) → +12 points each
- Low-risk keywords (e.g. healthy, normal, no abnormality) → -5 points each
- Score clamped between 0–100
- Low: 0–29 | Medium: 30–69 | High: 70–100

---

## 📁 Project Structure

```
scalp-risk/
├── app/
│   ├── Http/Controllers/
│   │   ├── Auth/AuthController.php
│   │   ├── DashboardController.php
│   │   ├── ScanController.php
│   │   └── Admin/
│   ├── Models/
│   │   ├── User.php
│   │   └── Scan.php
│   └── Services/
│       ├── OcrService.php          ← Tesseract wrapper
│       └── RiskAnalyzerService.php ← Scoring engine
├── resources/js/
│   ├── Pages/
│   │   ├── Dashboard.jsx
│   │   ├── Scans/
│   │   │   ├── Upload.jsx
│   │   │   ├── Index.jsx
│   │   │   └── Show.jsx
│   │   └── Admin/
│   │       ├── Dashboard.jsx
│   │       └── Users/
│   └── Layouts/
│       └── AppLayout.jsx
└── database/migrations/
```

---

## 🔧 Customizing Risk Keywords

Edit `app/Services/RiskAnalyzerService.php` to add your own keywords:

```php
protected array $highRiskKeywords = [
    'alopecia', 'psoriasis', 'lesion', // add more here
];

protected array $mediumRiskKeywords = [
    'dandruff', 'thinning', // add more here
];
```

---

## 🗺️ Roadmap

- [ ] Queue-based async OCR processing for large files
- [ ] Image preprocessing (contrast, sharpening) before OCR
- [ ] Export scan report to PDF
- [ ] Multi-language OCR support (Bahasa Indonesia)
- [ ] REST API for mobile app integration
- [ ] AI-powered analysis using OpenAI Vision API

---

## 👨‍💻 Author

**Arief Eko Wicaksono**
Senior Fullstack Engineer — Laravel · Node.js · Vue.js · React

- 🌐 [LinkedIn](https://www.linkedin.com/in/arief-eko-wicaksono-4175a12a)
- 💻 [GitHub](https://github.com/ariefeko)
- 📧 riff.sense@gmail.com

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
