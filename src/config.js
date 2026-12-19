/**
 * Konfigurasi rahasia dibaca dari environment variable,
 * bukan ditulis langsung di kode.
 */
const config = {
  dbPassword: process.env.DB_PASSWORD,
  apiKey: process.env.API_KEY,
};

module.exports = { config };
