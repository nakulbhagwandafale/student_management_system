const pool = require('../config/db');

/**
 * Logs an activity to the activity_logs table.
 * @param {string} action - The action performed (CREATE, UPDATE, DELETE)
 * @param {string} entity - The entity type (STUDENT)
 * @param {number|null} entityId - The entity ID
 * @param {object|null} details - Additional details (JSON)
 */
async function logActivity(action, entity, entityId = null, details = null) {
  try {
    await pool.query(
      'INSERT INTO activity_logs (action, entity, entity_id, details) VALUES ($1, $2, $3, $4)',
      [action, entity, entityId, details ? JSON.stringify(details) : null]
    );
  } catch (err) {
    // Don't let logging errors break the main flow
    console.error('Activity logging error:', err.message);
  }
}

module.exports = { logActivity };
