const test = require("node:test");
const assert = require("node:assert");
const {
  calculateTotalPrice,
  applyDiscount,
  formatRupiah,
} = require("../src/utils");
const { calculateOrder } = require("../src/order");
const {
  generateDailyReport,
  generateWeeklyReport,
  generateMonthlyReport,
} = require("../src/report");

test("calculateTotalPrice: harga total, 0 jika qty tidak valid", () => {
  assert.strictEqual(calculateTotalPrice(3, 5000), 15000);
  assert.strictEqual(calculateTotalPrice(0, 5000), 0);
  assert.strictEqual(calculateTotalPrice(-1, 5000), 0);
});

test("applyDiscount: diskon persen", () => {
  assert.strictEqual(applyDiscount(200000, 10), 180000);
});

test("formatRupiah: format rupiah", () => {
  assert.strictEqual(formatRupiah(1500000), "Rp 1.500.000");
  assert.strictEqual(formatRupiah(500), "Rp 500");
});

test("calculateOrder: member gold + kupon HEMAT10, kota jember", () => {
  const hasil = calculateOrder({
    items: [
      { name: "Kopi", quantity: 2, unitPrice: 25000 },
      { name: "Roti", quantity: 3, unitPrice: 15000 },
    ],
    member: "gold",
    kupon: "HEMAT10",
    kota: "jember",
  });
  assert.strictEqual(hasil.subtotal, 95000);
  assert.strictEqual(hasil.diskon, 24250);
  assert.strictEqual(hasil.ongkir, 10000);
  assert.ok(Math.abs(hasil.total - 88532.5) < 0.01);
});

test("calculateOrder: belanja besar gratis ongkir", () => {
  const hasil = calculateOrder({
    items: [{ name: "TV", quantity: 1, unitPrice: 1000000 }],
    kota: "surabaya",
  });
  assert.strictEqual(hasil.ongkir, 0);
});

test("calculateOrder: keranjang kosong mengembalikan objek kosong", () => {
  assert.deepStrictEqual(calculateOrder({ items: [] }), {});
});

test("report: harian, mingguan, bulanan menghasilkan teks dengan judul berbeda", () => {
  const data = [{ nama: "Budi", total: 50000 }];
  assert.ok(generateDailyReport(data).startsWith("LAPORAN HARIAN"));
  assert.ok(generateWeeklyReport(data).startsWith("LAPORAN MINGGUAN"));
  assert.ok(generateMonthlyReport(data).startsWith("LAPORAN BULANAN"));
  assert.ok(generateDailyReport(data).includes("TOTAL: 50000"));
});
