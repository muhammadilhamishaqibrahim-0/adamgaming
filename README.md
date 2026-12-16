# E-LPG Rayhan — Pangkalan Gas Pintar

**Satu codebase terintegrasi untuk pangkalan gas E-LPG Rayhan.**

E-LPG Rayhan adalah produk utama: aplikasi pangkalan (Laravel + MySQL + Blade) dengan **Dasbor Pintar** modern yang disajikan langsung di `/dasbor`, didukung mesin AI/ML untuk LISA, prediksi permintaan, simulasi, dan audit anomali.

| Bagian | Folder | Peran | Stack |
| --- | --- | --- | --- |
| **Aplikasi pangkalan E-LPG Rayhan** | `apps/pangkalan` | Pembukuan, pesanan COD, pelanggan, stok, laporan, pengguna, REST API v1 | Laravel 13 + MySQL + Blade + Tailwind |
| **Dasbor Pintar E-LPG Rayhan** | `apps/elpijix/frontend` | Dasbor modern: hero 3D tabung, stok, transaksi, pesanan, LISA, prediksi, audit anomali, perencanaan | React + TypeScript + Vite + Three.js + Framer Motion |
| **Mesin AI & ML** | `apps/elpijix/backend` | LISA dua arah, prakiraan, what-if, klaster, deteksi anomali | FastAPI + SQLAlchemy + scikit-learn |
| **REST API Pangkalan** | `apps/pangkalan` | API v1 untuk produk, pelanggan, pesanan, transaksi, stok, dashboard | Laravel Sanctum (Bearer token) |
| **AI Platform** | `apps/pangkalan/ai-platform` | Lapisan AI keuangan pangkalan (opsional) | FastAPI + React |
| **ML Service** | `apps/pangkalan/ml-service` | Prediksi permintaan, risiko stok, anomali | FastAPI + NumPy |

Nama **ELPIJI-X** dipertahankan sebagai nama internal mesin visual dan AI di folder `apps/elpijix`; merek yang tampil di antarmuka adalah **E-LPG Rayhan**. Integrasi dilakukan lewat satu struktur folder, dokumentasi bersama, launcher terpadu, portal, REST API Pangkalan, dan dasbor modern yang disajikan Laravel.

---

## Struktur Repository

```text
elpijix-rayhan/
├── apps/
│   ├── elpijix/                 # ELPIJI-X
│   │   ├── backend/             # FastAPI (port 8000)
│   │   ├── frontend/            # React/Vite (port 5180)
│   │   ├── android/             # Capacitor Android project
│   │   └── scripts/
│   └── pangkalan/               # E-LPG Rayhan (Laravel 13)
│       ├── app/
│       │   ├── Http/Controllers/Api/V1/   # REST API
│       │   ├── Http/Requests/Api/V1/      # Form Request
│       │   └── Http/Resources/            # API Resource
│       ├── routes/
│       │   ├── web.php          # UI Blade
│       │   └── api.php          # REST API v1
│       ├── ai-platform/         # AI platform opsional
│       └── ml-service/          # ML service opsional
├── docs/
│   ├── ARSITEKTUR.md
│   ├── INTEGRASI.md
│   └── REST-API.md
├── portal/                      # Halaman portal integrasi
├── scripts/                     # Launcher PowerShell
├── start-all.ps1
└── README.md
```

---

## Arsitektur Singkat

```text
                    ┌──────────────────────────────────────────┐
                    │        E-LPG Rayhan · :8080              │
                    │  Laravel · Blade · MySQL `gas_rayhan`    │
                    │  REST API v1 · Sanctum                   │
                    │  /dasbor → React SPA (storage/app)       │
                    └───────────────────┬──────────────────────┘
                                        │
                    ┌───────────────────▼──────────────────────┐
                    │     Mesin AI & ML · FastAPI :8000        │
                    │  LISA · prakiraan · what-if · anomali    │
                    │  SQLite (data pilot dasbor)              │
                    └──────────────────────────────────────────┘

        Opsional: AI Platform :8020 / :5174 · ML Service :8100
```

- **E-LPG Rayhan** adalah aplikasi utama dan pintu masuk resmi pangkalan.
- **Dasbor Pintar** disajikan Laravel di `http://localhost:8080/dasbor` dan tetap berada di balik sesi pangkalan. Untuk pengembangan cepat, versi Vite tersedia di `http://localhost:5180`.
- **Mesin AI & ML** menyediakan data pilot untuk Dasbor Pintar (LISA, prakiraan, simulasi, audit anomali). Data transaksi pangkalan yang sesungguhnya tetap berada di MySQL melalui REST API v1; penyatuan sumber data adalah tahap berikutnya.
- **REST API Pangkalan** adalah jalur integrasi resmi: aplikasi lain (mobile, dashboard, atau layanan AI) dapat memakai token Sanctum untuk membaca/menulis data pangkalan.
- **AI Platform** dan **ML Service** adalah layanan pendukung milik E-LPG Rayhan; keduanya opsional.

Detail lengkap ada di [`docs/ARSITEKTUR.md`](docs/ARSITEKTUR.md) dan [`docs/INTEGRASI.md`](docs/INTEGRASI.md).

---

## Port & URL

| Layanan | URL | Keterangan |
| --- | --- | --- |
| **E-LPG Rayhan** | http://localhost:8080 | Aplikasi pangkalan (Laravel + Blade) |
| **Dasbor Pintar** | http://localhost:8080/dasbor | Dasbor modern, disajikan Laravel |
| Dasbor Pintar (dev) | http://localhost:5180 | Vite dev server untuk pengembangan cepat |
| Mesin AI & ML | http://localhost:8000/docs | Swagger FastAPI (LISA, prediksi, audit) |
| REST API Pangkalan | http://localhost:8080/api/v1 | API JSON + Sanctum |
| REST API Health | http://localhost:8080/api/v1/health | Cek status API publik |
| Portal integrasi | http://localhost:5500 | Halaman penghubung ekosistem |
| AI Platform | http://localhost:8020/docs | Opsional |
| ML Service | http://localhost:8100/docs | Opsional |

---

## Quick Start

### 1. Mesin Dasbor (ELPIJI-X)

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\start-elpijix.ps1
```

Atau manual:

```powershell
cd apps\elpijix\backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 0.0.0.0 --port 8000

cd ..\frontend
npm install
npm run dev -- --host 0.0.0.0 --port 5180
```

### 2. E-LPG Rayhan

Prasyarat: PHP 8.3+, Composer, MySQL/MariaDB (XAMPP), database `gas_rayhan`.

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\start-pangkalan.ps1
```

Atau manual:

```powershell
cd apps\pangkalan
composer install
copy .env.example .env   # jika .env belum ada
php artisan key:generate
php artisan migrate --seed
php artisan serve --host=0.0.0.0 --port=8080
```

### 3. Dasbor Pintar (disajikan Laravel)

```powershell
powershell -ExecutionPolicy Bypass -File .\build-dasbor.ps1
```

Atau manual:

```powershell
cd apps\elpijix\frontend
npm install
npm run build:laravel
```

Perintah ini membangun React dengan base `/dasbor/` lalu menyalin hasilnya ke
`apps\pangkalan\storage\app\dasbor`. Buka `http://localhost:8080/dasbor`.
Untuk pengembangan cepat dengan hot reload, jalankan `npm run dev -- --port 5180`.

### 4. Portal + semua aplikasi

```powershell
powershell -ExecutionPolicy Bypass -File .\start-all.ps1
```

### 5. AI Platform & ML Service (opsional)

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\start-ai.ps1
```

Panduan dependensi ada di `apps/pangkalan/ai-platform/README.md` dan `apps/pangkalan/ml-service/README.md`.

---

## Akun Demo

### E-LPG Rayhan (aplikasi pangkalan)

| Peran | Email | Password |
| --- | --- | --- |
| Admin | `admin@gasrayhan.test` | `password` |
| Kasir | `kasir@gasrayhan.test` | `password` |

### Mesin Dasbor Pintar (data pilot)

| Peran | Email | Password |
| --- | --- | --- |
| Warga | `warga@elpijix.id` | `demo1234` |
| Petugas | `petugas@elpijix.id` | `demo1234` |
| Admin | `admin@elpijix.id` | `demo1234` |

> Saat Dasbor Pintar dibuka dari sidebar E-LPG Rayhan, sesi demo diteruskan otomatis
> lewat `?peran=admin|petugas|warga` dan selalu mengikuti peran sesi Laravel, jadi tidak
> perlu login dua kali. Untuk membuka langsung, gunakan tombol demo di halaman masuk dasbor.

### REST API (contoh)

```bash
curl -X POST http://localhost:8080/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@gasrayhan.test","password":"password"}'
```

Gunakan `token` dari respons sebagai `Authorization: Bearer <token>`.

---

## REST API Pangkalan

Fitur utama:

- Autentikasi token **Laravel Sanctum**: register, login, logout, profil.
- CRUD **produk**, **pelanggan**, **pesanan**, **transaksi**, **stok masuk**, **pengajuan stok**.
- **Dashboard** ringkasan dan **laporan** agregat.
- Otorisasi berbasis peran: `admin`, `kasir`, `petugas`, `pelanggan`.
- Validasi lewat **Form Request**, respons lewat **API Resource**, status HTTP standar.
- Dokumentasi lengkap: [`docs/REST-API.md`](docs/REST-API.md).

Contoh endpoint:

```text
GET    /api/v1/health
POST   /api/v1/auth/register
POST   /api/v1/auth/login
GET    /api/v1/auth/me
POST   /api/v1/auth/logout

GET    /api/v1/produk
POST   /api/v1/produk
GET    /api/v1/produk/{id}
PUT    /api/v1/produk/{id}
DELETE /api/v1/produk/{id}

GET    /api/v1/pelanggan
POST   /api/v1/pelanggan
GET    /api/v1/pesanan
POST   /api/v1/pesanan
PATCH  /api/v1/pesanan/{id}/status
GET    /api/v1/transaksi
POST   /api/v1/transaksi
GET    /api/v1/dashboard
GET    /api/v1/laporan/ringkasan
```

---

## Verifikasi

| Pemeriksaan | Status |
| --- | --- |
| Dasbor Pintar `npm run typecheck` | lolos |
| Dasbor Pintar `npm run build` | lolos |
| Dasbor Pintar `npm run build:laravel` | lolos, tersalin ke `storage/app/dasbor` |
| Mesin AI & ML `pytest tests -q` | 19/19 lolos |
| Mesin AI & ML `verify_e2e.py --skip-build` | 56/56 lolos |
| E-LPG Rayhan REST API tests | 30/30 lolos (`tests/Feature/Api`) |
| E-LPG Rayhan `php artisan test` | dijalankan dari `apps/pangkalan` |
| Dasbor Pintar di `/dasbor` | login pangkalan + auto-login demo, tanpa error konsol |
| Karakter LISA di Dasbor Pintar | potret transparan 768px + crop wajah 320px tampil di nav dock, chat, landing, dan login; tanpa error konsol |
| Pemilih ekspresi LISA | lolos; Netral, Senyum, Sedih, Marah, dan Terkejut berganti di desktop dan mobile, lalu “Ikuti chat” mengembalikan emosi otomatis |
| Peralihan peran & sesi kedaluwarsa | lolos; auto-login mengikuti peran Laravel dan memulihkan token lama |
| Alur portal → login → Dasbor Pintar | lolos; berakhir di `/dasbor/app` tanpa error konsol |

---

## Catatan

- File `.env` disalin untuk kemudahan menjalankan proyek di mesin ini dan **tidak boleh** di-commit. Gunakan `.env.example` sebagai template.
- Android debug APK belum dapat dibangun di mesin ini karena Android SDK/Gradle tidak tersedia; `npx cap sync android` sudah berhasil, termasuk potret dan crop wajah LISA.
- Git CLI tidak tersedia di lingkungan ini; seluruh perubahan tersimpan langsung di filesystem.
- Merek utama yang tampil di UI adalah **E-LPG Rayhan** (Pangkalan Gas Pintar). **ELPIJI-X** dipertahankan sebagai nama internal mesin visual/AI di `apps/elpijix`; tidak ada branding lama seperti coffee/merchant yang dipertahankan.
- Dasbor Pintar saat ini memakai data pilot dari mesin AI/ML. Penyatuan penuh dengan data MySQL pangkalan (lewat REST API v1) adalah tahap integrasi berikutnya.
- Karakter LISA memakai lima potret transparan WebP di `apps/elpijix/frontend/src/assets/lisa` (Netral, Senyum, Sedih, Marah, Terkejut). Background studio pada gambar sumber sudah dihapus dan badge label dibuang; potret penuh dipakai di panel chat, landing, dan login, sedangkan crop wajah dipakai di nav dock dan avatar pesan.
- Jika Windows **Smart App Control** memblokir DLL scikit-learn, mesin AI/ML otomatis beralih ke fallback NumPy dengan skema respons yang sama. `GET /api/health` menampilkan `engine` aktif (`scikit-learn` atau `numpy-fallback`).
