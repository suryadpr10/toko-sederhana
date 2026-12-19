/**
 * Menghitung total harga.
 * @param {number} quantity - Jumlah item (> 0)
 * @param {number} unitPrice - Harga satuan
 * @returns {number} Total harga, atau 0 jika quantity tidak valid
 */
function calculateTotalPrice(quantity, unitPrice) {
  if (quantity <= 0) return 0;
  return quantity * unitPrice;
}

/**
 * Menghitung harga setelah dipotong diskon persen.
 * @param {number} price - Harga awal
 * @param {number} percent - Persentase diskon (0-100)
 * @returns {number} Harga setelah diskon
 */
function applyDiscount(price, percent) {
  const discountAmount = (price * percent) / 100;
  return price - discountAmount;
}

const DIGITS_PER_GROUP = 3;

/**
 * Mengubah angka menjadi format rupiah, misalnya 1500000 menjadi "Rp 1.500.000".
 * @param {number} amount - Nominal uang
 * @returns {string} Teks rupiah dengan pemisah titik ribuan
 */
function formatRupiah(amount) {
  const digits = String(amount);
  let result = "";
  let digitCount = 0;

  for (let index = digits.length - 1; index >= 0; index--) {
    result = digits[index] + result;
    digitCount++;
    if (digitCount % DIGITS_PER_GROUP === 0 && index !== 0) {
      result = "." + result;
    }
  }

  return "Rp " + result;
}

module.exports = { calculateTotalPrice, applyDiscount, formatRupiah };
