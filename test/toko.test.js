const test = require("node:test");
const assert = require("node:assert");
const { p, d, f } = require("../src/utils");
const { prc } = require("../src/order");
const { r1, r2, r3 } = require("../src/report");

test("p: harga total, 0 jika qty tidak valid", () => {
  assert.strictEqual(p(3, 5000), 15000);
  assert.strictEqual(p(0, 5000), 0);
  assert.strictEqual(p(-1, 5000), 0);
});

test("d: diskon persen", () => {
  assert.strictEqual(d(200000, 10), 180000);
});

test("f: format rupiah", () => {
  assert.strictEqual(f(1500000), "Rp 1.500.000");
  assert.strictEqual(f(500), "Rp 500");
});

test("prc: member gold + kupon HEMAT10, kota jember", () => {
  const hasil = prc({
    items: [
      { n: "Kopi", q: 2, h: 25000 },
      { n: "Roti", q: 3, h: 15000 },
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

test("prc: belanja besar gratis ongkir", () => {
  const hasil = prc({
    items: [{ n: "TV", q: 1, h: 1000000 }],
    kota: "surabaya",
  });
  assert.strictEqual(hasil.ongkir, 0);
});

test("prc: keranjang kosong mengembalikan objek kosong", () => {
  assert.deepStrictEqual(prc({ items: [] }), {});
});

test("report: r1, r2, r3 menghasilkan teks dengan judul berbeda", () => {
  const data = [{ nama: "Budi", total: 50000 }];
  assert.ok(r1(data).startsWith("LAPORAN HARIAN"));
  assert.ok(r2(data).startsWith("LAPORAN MINGGUAN"));
  assert.ok(r3(data).startsWith("LAPORAN BULANAN"));
  assert.ok(r1(data).includes("TOTAL: 50000"));
});
