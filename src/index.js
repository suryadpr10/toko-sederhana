/* eslint-disable no-console */
const { calculateTotalPrice, applyDiscount, formatRupiah } = require("./utils");
const { calculateOrder } = require("./order");
const { generateDailyReport } = require("./report");

const orderResult = calculateOrder({
  items: [
    { name: "Kopi", quantity: 2, unitPrice: 25000 },
    { name: "Roti", quantity: 3, unitPrice: 15000 },
  ],
  member: "gold",
  kupon: "HEMAT10",
  kota: "jember",
});

console.log("Harga 3 x 5000 =", formatRupiah(calculateTotalPrice(3, 5000)));
console.log(
  "Diskon 10% dari 200000 =",
  formatRupiah(applyDiscount(200000, 10)),
);
console.log("Total bayar =", formatRupiah(Math.round(orderResult.total)));
console.log(
  generateDailyReport([
    { nama: "Budi", total: 50000 },
    { nama: "Sari", total: 75000 },
  ]),
);
