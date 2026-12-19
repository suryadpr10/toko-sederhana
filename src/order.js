const MEMBER_DISCOUNT_PERCENT = new Map([
  ["gold", 15],
  ["silver", 10],
  ["bronze", 5],
]);
const COUPON_FLAT_DISCOUNT = new Map([["HEMAT10", 10000]]);
const COUPON_PERCENT_DISCOUNT = new Map([["DISKON20", 20]]);

const PERCENT_DIVISOR = 100;
const TAX_PERCENT = 11;
const FREE_SHIPPING_MIN_AMOUNT = 500000;
const LOCAL_CITY = "jember";
const LOCAL_SHIPPING_FEE = 10000;
const DEFAULT_SHIPPING_FEE = 20000;

/**
 * Menjumlahkan harga semua item yang valid.
 * Item dengan qty atau harga tidak valid dilewati dan dicatat di warnings.
 * @param {Array<{name: string, quantity: number, unitPrice: number}>} items - Daftar item
 * @param {string[]} warnings - Array penampung pesan peringatan
 * @returns {number} Subtotal
 */
function calculateSubtotal(items, warnings) {
  let subtotal = 0;

  for (const { name, quantity, unitPrice } of items) {
    if (!(quantity > 0)) {
      warnings.push(`qty salah ${name}`);
    } else if (!(unitPrice > 0)) {
      warnings.push(`harga salah ${name}`);
    } else {
      subtotal += quantity * unitPrice;
    }
  }

  return subtotal;
}

/**
 * Menghitung total diskon dari level member dan kupon.
 * @param {number} subtotal - Subtotal sebelum diskon
 * @param {string} [member] - Level member: gold, silver, atau bronze
 * @param {string} [coupon] - Kode kupon: HEMAT10 atau DISKON20
 * @returns {number} Total potongan harga
 */
function calculateDiscount(subtotal, member, coupon) {
  const memberPercent = MEMBER_DISCOUNT_PERCENT.get(member) ?? 0;
  const couponFlat = COUPON_FLAT_DISCOUNT.get(coupon) ?? 0;
  const couponPercent = COUPON_PERCENT_DISCOUNT.get(coupon) ?? 0;

  const memberDiscount = (subtotal * memberPercent) / PERCENT_DIVISOR;
  const couponDiscount =
    couponFlat + (subtotal * couponPercent) / PERCENT_DIVISOR;

  return memberDiscount + couponDiscount;
}

/**
 * Menghitung ongkos kirim. Gratis jika belanja besar.
 * @param {number} amount - Nilai belanja setelah diskon
 * @param {string} [city] - Kota tujuan
 * @returns {number} Ongkos kirim
 */
function calculateShipping(amount, city) {
  if (amount > FREE_SHIPPING_MIN_AMOUNT) return 0;
  return city === LOCAL_CITY ? LOCAL_SHIPPING_FEE : DEFAULT_SHIPPING_FEE;
}

/**
 * Menghitung rincian pesanan: subtotal, diskon, pajak, ongkir, dan total.
 * @param {object} order - Data pesanan
 * @param {Array<{name: string, quantity: number, unitPrice: number}>} order.items - Daftar item
 * @param {string} [order.member] - Level member
 * @param {string} [order.kupon] - Kode kupon
 * @param {string} [order.kota] - Kota tujuan
 * @returns {object} Rincian biaya, atau objek kosong jika keranjang kosong
 */
function calculateOrder(order) {
  if (!order || !order.items || order.items.length === 0) return {};

  const warnings = [];
  const subtotal = calculateSubtotal(order.items, warnings);
  const discount = calculateDiscount(subtotal, order.member, order.kupon);
  const amountAfterDiscount = Math.max(subtotal - discount, 0);
  const tax = (amountAfterDiscount * TAX_PERCENT) / PERCENT_DIVISOR;
  const shipping = calculateShipping(amountAfterDiscount, order.kota);

  return {
    subtotal,
    diskon: discount,
    pajak: tax,
    ongkir: shipping,
    total: amountAfterDiscount + tax + shipping,
    warnings,
  };
}

module.exports = { calculateOrder };
