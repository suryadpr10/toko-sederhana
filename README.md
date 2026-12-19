# toko-sederhana

Proyek kasir sederhana (hitung harga, diskon member, kupon, pajak, ongkir, dan laporan).
Sudah distandarisasi: naming deskriptif, JSDoc, tanpa magic number, tanpa kredensial hardcoded.

## Menjalankan

```bash
npm install
npm start
npm test
npm run lint
```

## Konfigurasi

Salin `.env.example` menjadi `.env` lalu isi nilainya. File `.env` tidak ikut di-commit.

## Struktur

- `src/utils.js` : fungsi bantu harga, diskon, format rupiah
- `src/order.js` : perhitungan pesanan (subtotal, diskon, pajak, ongkir)
- `src/report.js` : laporan harian, mingguan, bulanan
- `src/config.js` : konfigurasi dari environment variable
- `test/` : unit test
