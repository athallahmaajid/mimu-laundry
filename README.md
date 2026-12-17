# Bersih Studio — Kasir Laundry

Aplikasi kasir laundry berbasis React yang terhubung ke backend
`https://laundry-backend-tan.vercel.app/` untuk mencatat pesanan, membuat bon,
mencatat pengeluaran harian, dan memantau status pengambilan pesanan.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite (biasanya `http://localhost:5173`).

## Build produksi

```bash
npm run build
npm run preview
```

## Konfigurasi backend

URL backend dapat diatur lewat variabel lingkungan `VITE_API_BASE_URL`
(lihat `.env.example`). Jika tidak diisi, aplikasi memakai
`https://laundry-backend-tan.vercel.app`.

Semua endpoint data membutuhkan login. Pengguna mendaftar/masuk lewat halaman
auth, lalu token akses disimpan di `localStorage` browser dengan kunci
`bersih-studio-session`. Access token diperbarui otomatis memakai refresh token
saat kedaluwarsa atau saat server mengembalikan `401`.

## Fitur

- **Autentikasi** — daftar akun, masuk, keluar, dan sesi yang tetap tersimpan.
- **Kasir** — form pesanan, estimasi harga, preview bon, simpan ke server, dan cetak bon.
- **Pengeluaran Harian** — catat pengeluaran dan lihat total hari ini.
- **History** — tandai pesanan yang sudah diambil pelanggan (tersimpan di server).

## Struktur

```text
src/
├── components/      # Komponen UI bersama: kasir, pengeluaran, history, ikon
├── data/            # Daftar layanan dan tarif
├── hooks/           # useSession (sesi auth) dan useToast
├── lib/             # api, session, format tanggal/uang, pricing, user
├── pages/           # AuthPage, KasirPage, ExpensesPage, HistoryPage
├── styles/          # Gaya halaman auth dan komponen tambahan
├── App.jsx          # Navigasi, state pesanan/pengeluaran, auth gate, toast
├── main.jsx         # Entry point React
└── styles.css       # Gaya utama aplikasi
```
