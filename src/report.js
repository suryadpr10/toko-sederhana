/**
 * Membuat teks laporan dari daftar pesanan.
 * @param {string} title - Judul laporan
 * @param {Array<{nama: string, total: number}>} orders - Daftar pesanan
 * @returns {string} Teks laporan lengkap dengan total dan jumlah
 */
function buildReport(title, orders) {
  let grandTotal = 0;
  const lines = orders.map((order, index) => {
    grandTotal += order.total;
    return `${index + 1}. ${order.nama} - ${order.total}`;
  });

  return (
    [title, ...lines, `TOTAL: ${grandTotal}`, `JUMLAH: ${orders.length}`].join(
      "\n",
    ) + "\n"
  );
}

/** @param {Array<{nama: string, total: number}>} orders */
const generateDailyReport = (orders) => buildReport("LAPORAN HARIAN", orders);

/** @param {Array<{nama: string, total: number}>} orders */
const generateWeeklyReport = (orders) =>
  buildReport("LAPORAN MINGGUAN", orders);

/** @param {Array<{nama: string, total: number}>} orders */
const generateMonthlyReport = (orders) =>
  buildReport("LAPORAN BULANAN", orders);

module.exports = {
  generateDailyReport,
  generateWeeklyReport,
  generateMonthlyReport,
};
