const express = require('express');
const router = express.Router();
const { getSummary, getActivityLogs, getCourses } = require('../controllers/analyticsController');

// GET /api/analytics/summary — Dashboard statistics
router.get('/summary', getSummary);

// GET /api/analytics/activity-logs — Recent activity logs
router.get('/activity-logs', getActivityLogs);

// GET /api/analytics/courses — Unique course list for filters
router.get('/courses', getCourses);

module.exports = router;
