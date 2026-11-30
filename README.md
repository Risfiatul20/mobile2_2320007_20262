# mobile2_2320007_20262

Praktikum Modul 12 - Pemrograman Mobile 2

Aplikasi operasional toko berbasis Expo React Native dengan backend Laravel 13 dan autentikasi Sanctum.

## Teknologi

- React Native + Expo SDK 58
- TypeScript
- Expo Router
- Laravel 13 + Sanctum
- MySQL / MariaDB

## Fitur

- Login, register, dan logout dengan token Sanctum
- Profil pengguna: update nama, email, nomor HP
- Upload foto profil (kamera/galeri, validasi 5 MB, optimasi WebP)
- Ganti kata sandi dengan verifikasi kata sandi lama
- Dashboard ringkasan toko
- Katalog produk dengan pencarian dan filter kategori
- Riwayat transaksi dan ringkasan kasir
- Laporan omzet, margin, dan produk terlaris
- Desain antarmuka baru: warm ledger, tipografi serif + mono, dan komponen UI konsisten

## Menjalankan di Lokal

```bash
npm install
npx expo start
```

API lokal memakai fallback `http://192.168.1.7:8000/api` saat development. Ubah IP tersebut di `src/config/api.ts` jika IP Wi-Fi laptop berbeda.

## Konfigurasi API Production

API production dibaca dari `EXPO_PUBLIC_API_URL`. Isi nilai tersebut di `eas.json` pada profile `preview` dan `production` setelah backend Railway aktif:

```json
"EXPO_PUBLIC_API_URL": "https://domain-railway-anda.up.railway.app/api"
```

Jangan menaruh URL lokal di build production.

## Build APK dengan EAS

```bash
npx eas-cli login
npx eas-cli init
npx eas-cli build --platform android --profile preview
```

## Backend

Kode backend Laravel berada di folder `RisfiatulAppApi/` dan memiliki repository terpisah. Panduan deploy Railway ada di `RisfiatulAppApi/DEPLOYMENT.md`.
