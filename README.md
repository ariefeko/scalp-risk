# Scalp Risk

**Scalp Risk** adalah aplikasi berbasis Laravel yang digunakan untuk menganalisis screenshot aktivitas lari menggunakan teknologi OCR (Optical Character Recognition).

Aplikasi ini dapat mengekstrak data seperti **jarak, pace, kalori, waktu, dan elevasi** dari gambar aktivitas lari (misalnya dari aplikasi seperti Strava).

Proses OCR menggunakan **Tesseract OCR** dengan preprocessing gambar menggunakan **Imagick** untuk meningkatkan akurasi pembacaan teks.

---

# 🚀 Tech Stack

Backend

* Laravel 11
* PHP 8.4
* MySQL
* Tesseract OCR
* Imagick

Frontend

* Vue 3
* Inertia.js
* TailwindCSS
* Vite

Environment

* Docker menggunakan Laravel Sail

---

# 📦 Fitur Utama

* Upload screenshot aktivitas lari
* Preprocessing gambar menggunakan Imagick
* Ekstraksi teks menggunakan Tesseract OCR
* Parsing data menggunakan Regex
* Interface berbasis Vue + Inertia

Contoh data yang berhasil diekstrak:

```
Distance: 9.14 km
Pace: 5:51/km
Calories: 577
Elevation: 180 m
Moving Time: 53:25
```

---

# 🛠 Persyaratan Sistem

Pastikan sistem sudah memiliki:

* Docker
* Docker Compose
* Docker
* Node.js (versi 18 atau lebih baru)
* Git

---

# ⚙️ Cara Instalasi

Clone repository:

```
git clone https://gitlab.com/your-username/scalp-risk.git
cd scalp-risk
```

Install dependency Laravel:

```
composer install
```

Install dependency frontend:

```
npm install
```

Salin file environment:

```
cp .env.example .env
```

Generate application key:

```
php artisan key:generate
```

---

# 🐳 Menjalankan Project dengan Laravel Sail

Jalankan container Docker:

```
./vendor/bin/sail up -d
```

Jalankan migrasi database:

```
./vendor/bin/sail artisan migrate
```

Menjalankan development server frontend:

```
./vendor/bin/sail npm run dev
```

Aplikasi dapat diakses melalui:

```
http://localhost
```

---

# 📂 Struktur Project

```
app
 ├── Http
 │   └── Controllers
 │       └── OcrController.php
 │
 └── Services
     └── OcrService.php

resources
 └── js
     └── Pages
         └── Ocr
             └── Test.vue
```

---

# 🔍 Alur Proses OCR

1. User mengupload screenshot aktivitas
2. Gambar diproses menggunakan Imagick:

   * Auto orientasi
   * Resize (2x)
   * Konversi grayscale
   * Sharpen
   * Adaptive threshold
3. Tesseract melakukan OCR pada gambar yang telah diproses
4. Data teks diparsing menggunakan Regex
5. Data hasil ekstraksi ditampilkan di halaman Vue

---

# 🧪 Endpoint OCR

```
GET  /ocr
POST /ocr
```

Endpoint ini digunakan untuk upload gambar dan menampilkan hasil OCR.

---

# 📊 Pengembangan Selanjutnya

Beberapa fitur yang direncanakan:

* Crop area statistik sebelum OCR
* Sistem penilaian aktivitas (scoring engine)
* Penyimpanan histori aktivitas
* Dashboard analisis performa

---

# 🧑‍💻 Development

Untuk menjalankan perintah Laravel melalui Sail:

```
./vendor/bin/sail artisan
```

Contoh:

```
./vendor/bin/sail artisan migrate
./vendor/bin/sail artisan tinker
```

---

# 📜 Lisensi

Project ini menggunakan lisensi MIT.
