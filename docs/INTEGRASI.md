# Catatan Integrasi

Dokumen ini mencatat apa yang digabungkan, apa yang sengaja dipertahankan terpisah, dan cara memverifikasi hasilnya.

## 1. Yang Digabungkan

- **Satu folder root** `elpijix-rayhan` berisi kedua codebase.
- **Satu produk utama E-LPG Rayhan** dengan **Dasbor Pintar** React di `/dasbor`, disajikan Laravel dari `storage/app/dasbor`.
- **Satu README** dengan arsitektur, port, akun demo, dan quick start.
- **Satu set launcher** PowerShell untuk menjalankan mesin dasbor, E-LPG Rayhan, portal, dan layanan AI/ML.
- **Satu portal** statis sebagai pintu masuk E-LPG Rayhan.
- **Dokumentasi arsitektur & integrasi** di `docs/`.
- **REST API Pangkalan** di `apps/pangkalan/routes/api.php` sebagai jalur integrasi resmi.
- **Build khusus Laravel** lewat `npm run build:laravel` / `.\build-dasbor.ps1`.

## 2. Yang Tidak Diubah

- UI, routing, state management, 3D viewer, dan animasi dasbor (kini bermerek E-LPG Rayhan).
- Backend FastAPI dan skema SQLite `elpijix_schema_v5`.
- Seluruh halaman Blade, controller web, dan alur bisnis E-LPG Rayhan.
- Skema MySQL `gas_rayhan` yang sudah ada (kecuali tabel token Sanctum).
- Konfigurasi AI/ML yang sudah berjalan.

## 3. Pemetaan Folder

| Asal | Tujuan |
| --- | --- |
| `C:\pro\elpiji-x` | `apps/elpijix` |
| `C:\pro\e-lpg-rayhan` | `apps/pangkalan` |
| `e-lpg-rayhan\ai-platform` | `apps/pangkalan/ai-platform` |
| `e-lpg-rayhan\ml-service` | `apps/pangkalan/ml-service` |

Dependency berat yang tidak portabel tidak disalin:

- `.venv` milik `ai-platform` dan `ml-service` (dibuat ulang dengan `python -m venv`).
- `node_modules` milik `ai-platform/frontend` (jalankan `npm install`).
- `.git` kedua proyek asli (riwayat tetap ada di folder asal).

Dependency yang disalin agar langsung dapat dijalankan:

- `apps/elpijix/frontend/node_modules`
- `apps/pangkalan/vendor`
- `.env` lokal kedua aplikasi (jangan di-commit)

## 4. Perubahan Konfigurasi

- E-LPG Rayhan dijalankan di **port 8080** (sebelumnya 8000) agar tidak bentrok dengan FastAPI mesin dasbor.
- **Dasbor Pintar** disajikan di `http://localhost:8080/dasbor`; asetnya dibangun dengan base `/dasbor/`.
- Vite dev server untuk pengembangan dasbor dijalankan di **port 5180**.
- Portal di **port 5500**.
- AI Platform di **port 8020** (backend) dan **5174** (frontend).
- ML Service tetap di **port 8100**.

Nilai port dapat diubah lewat script launcher atau environment variable.

## 5. Keamanan

- Token Sanctum disimpan di tabel `personal_access_tokens` dan hanya ditampilkan sekali saat dibuat.
- Password di-hash dengan bcrypt.
- Endpoint tulis dibatasi middleware peran.
- Aset dan halaman `/dasbor` hanya dilayani untuk sesi Laravel yang sudah login.
- Jembatan demo `?peran=` mengikuti peran sesi Laravel. Permintaan peran lain
  otomatis dialihkan ke peran yang sesuai, sehingga URL tidak bisa menaikkan hak akses.
- File `.env` berisi kredensial lokal; sudah masuk `.gitignore`.
- Jangan gunakan kredensial demo di lingkungan produksi.

## 6. Verifikasi Cepat

```powershell
# Dasbor Pintar
cd apps\elpijix\frontend
npm run typecheck
npm run build:laravel

cd ..\backend
.\.venv\Scripts\python.exe -m pytest tests -q

# E-LPG Rayhan
cd ..\..\pangkalan
php artisan test
php artisan route:list --path=api
php artisan route:list --path=dasbor
```

## 7. Roadmap Integrasi Lanjutan

1. **Penyatuan data** — Dasbor Pintar membaca data pangkalan asli lewat `/api/v1` (produk, pesanan, transaksi, stok) alih-alih data pilot.
2. **SSO penuh** — sesi Laravel langsung menjadi identitas dasbor tanpa demo bridge `?peran=`.
3. **Webhook & antrean** — notifikasi perubahan pesanan/stok antara Laravel dan mesin dasbor.
4. **API versi 2** — penambahan endpoint khusus sinkronisasi.
5. **Android** — arahkan `VITE_API_URL` ke API pangkalan atau mesin dasbor sesuai modul.
