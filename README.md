# toko-sederhana

Proyek kasir sederhana (hitung harga, diskon member, kupon, pajak, ongkir, dan laporan).
Dipakai sebagai bahan latihan review dan refactoring kode.

## Menjalankan

```bash
npm install
npm start
npm test
```

## Struktur

- `src/utils.js` : fungsi bantu harga, diskon, format rupiah
- `src/order.js` : perhitungan pesanan
- `src/report.js` : laporan harian, mingguan, bulanan
- `test/` : unit test
