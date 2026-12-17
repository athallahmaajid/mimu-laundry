# MIMU Laundry — Kasir Laundry

Aplikasi kasir laundry berbasis React untuk mencatat pesanan, membuat bon, mencatat pengeluaran harian, dan memantau status pengambilan pesanan.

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

## Struktur

```text
src/
├── components/      # Komponen UI bersama, kasir, pengeluaran, dan history
├── data/            # Daftar layanan dan tarif
├── hooks/           # useLocalStorage dan useToast
├── lib/             # Format tanggal/uang, perhitungan harga, kunci penyimpanan
├── pages/           # KasirPage, ExpensesPage, HistoryPage
├── App.jsx          # Navigasi, state pesanan/pengeluaran, toast
├── main.jsx         # Entry point React
└── styles.css       # Gaya aplikasi
```

## Catatan data

Pesanan dan pengeluaran disimpan di `localStorage` browser dengan kunci yang sama seperti versi sebelumnya (`bersih-studio-orders` dan `bersih-studio-expenses`), sehingga data lama tetap terbaca.
