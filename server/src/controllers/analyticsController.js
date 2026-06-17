const pool = require('../config/db');

// GET /api/analytics/summary — Dashboard statistics
const getSummary = async (req, res) => {
  try {
    // Total students
    const totalResult = await pool.query('SELECT COUNT(*) AS total FROM students');

    // Students by course
    const courseResult = await pool.query(
      'SELECT course, COUNT(*) AS count FROM students GROUP BY course ORDER BY count DESC'
    );

    // Students by gender
    const genderResult = await pool.query(
      'SELECT gender, COUNT(*) AS count FROM students GROUP BY gender ORDER BY gender'
    );

    // Students by year
    const yearResult = await pool.query(
      'SELECT year, COUNT(*) AS count FROM students GROUP BY year ORDER BY year'
    );

    // Recently added students (last 5)
    const recentResult = await pool.query(
      'SELECT id, name, admission_no, course, created_at FROM students ORDER BY created_at DESC LIMIT 5'
    );

    res.json({
      success: true,
      data: {
        totalStudents: parseInt(totalResult.rows[0].total, 10),
        byCourse: courseResult.rows,
        byGender: genderResult.rows,
        byYear: yearResult.rows,
        recentStudents: recentResult.rows,
      },
    });
  } catch (err) {
    console.error('Error fetching analytics:', err);
    res.status(500).json({ success: false, message: 'Server error while fetching analytics' });
  }
};

// GET /api/activity-logs — Recent activity logs
const getActivityLogs = async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10)));

    const result = await pool.query(
      'SELECT * FROM activity_logs ORDER BY created_at DESC LIMIT $1',
      [limitNum]
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (err) {
    console.error('Error fetching activity logs:', err);
    res.status(500).json({ success: false, message: 'Server error while fetching activity logs' });
  }
};

// GET /api/students/courses/list — Get unique course names for filter dropdown
const getCourses = async (req, res) => {
  try {
    const result = await pool.query('SELECT DISTINCT course FROM students ORDER BY course');
    res.json({
      success: true,
      data: result.rows.map(row => row.course),
    });
  } catch (err) {
    console.error('Error fetching courses:', err);
    res.status(500).json({ success: false, message: 'Server error while fetching courses' });
  }
};

module.exports = { getSummary, getActivityLogs, getCourses };
