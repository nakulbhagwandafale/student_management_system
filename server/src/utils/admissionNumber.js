const pool = require('../config/db');

/**
 * Generates a unique admission number in format: ADM20260001, ADM20260002, etc.
 * Uses PostgreSQL sequence for guaranteed uniqueness.
 */
async function generateAdmissionNumber() {
  const result = await pool.query("SELECT nextval('admission_seq') AS seq");
  const seq = result.rows[0].seq;
  const year = new Date().getFullYear();
  const padded = String(seq).padStart(4, '0');
  return `ADM${year}${padded}`;
}

module.exports = { generateAdmissionNumber };
