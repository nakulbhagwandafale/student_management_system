const pool = require('../config/db');
const { generateAdmissionNumber } = require('../utils/admissionNumber');
const { logActivity } = require('../middleware/activityLogger');
const path = require('path');
const fs = require('fs');

// GET /api/students — Fetch all students with pagination, search, filter
const getAllStudents = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      search = '',
      course = '',
      year = '',
      gender = '',
      sortBy = 'created_at',
      sortOrder = 'DESC',
    } = req.query;

    const pageNum = Math.max(1, parseInt(page, 10));
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10)));
    const offset = (pageNum - 1) * limitNum;

    // Allowed sort columns to prevent SQL injection
    const allowedSorts = ['name', 'admission_no', 'course', 'year', 'created_at', 'email'];
    const safeSort = allowedSorts.includes(sortBy) ? sortBy : 'created_at';
    const safeOrder = sortOrder.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    // Build WHERE clauses dynamically
    const conditions = [];
    const params = [];
    let paramIndex = 1;

    if (search) {
      conditions.push(`(name ILIKE $${paramIndex} OR email ILIKE $${paramIndex} OR admission_no ILIKE $${paramIndex})`);
      params.push(`%${search}%`);
      paramIndex++;
    }

    if (course) {
      conditions.push(`course = $${paramIndex}`);
      params.push(course);
      paramIndex++;
    }

    if (year) {
      conditions.push(`year = $${paramIndex}`);
      params.push(parseInt(year, 10));
      paramIndex++;
    }

    if (gender) {
      conditions.push(`gender = $${paramIndex}`);
      params.push(gender);
      paramIndex++;
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    // Count total records (for pagination metadata)
    const countQuery = `SELECT COUNT(*) FROM students ${whereClause}`;
    const countResult = await pool.query(countQuery, params);
    const totalRecords = parseInt(countResult.rows[0].count, 10);
    const totalPages = Math.ceil(totalRecords / limitNum);

    // Fetch paginated records
    const dataQuery = `
      SELECT * FROM students 
      ${whereClause} 
      ORDER BY ${safeSort} ${safeOrder} 
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `;
    const dataResult = await pool.query(dataQuery, [...params, limitNum, offset]);

    res.json({
      success: true,
      data: dataResult.rows,
      pagination: {
        currentPage: pageNum,
        totalPages,
        totalRecords,
        limit: limitNum,
        hasNext: pageNum < totalPages,
        hasPrev: pageNum > 1,
      },
    });
  } catch (err) {
    console.error('Error fetching students:', err);
    res.status(500).json({ success: false, message: 'Server error while fetching students' });
  }
};

// GET /api/students/:id — Fetch single student
const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM students WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    res.json({ success: true, data: result.rows[0] });
  } catch (err) {
    console.error('Error fetching student:', err);
    res.status(500).json({ success: false, message: 'Server error while fetching student' });
  }
};

// POST /api/students — Add new student
const createStudent = async (req, res) => {
  try {
    const { name, course, year, date_of_birth, email, mobile, gender, address } = req.body;

    // Generate unique admission number
    const admission_no = await generateAdmissionNumber();

    // Handle photo upload
    const photo_url = req.file ? `/uploads/${req.file.filename}` : null;

    const result = await pool.query(
      `INSERT INTO students (admission_no, name, course, year, date_of_birth, email, mobile, gender, address, photo_url)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [admission_no, name, course, parseInt(year, 10), date_of_birth, email, mobile, gender, address, photo_url]
    );

    // Log activity
    await logActivity('CREATE', 'STUDENT', result.rows[0].id, { name, admission_no });

    res.status(201).json({
      success: true,
      message: 'Student added successfully',
      data: result.rows[0],
    });
  } catch (err) {
    console.error('Error creating student:', err);

    // Handle unique constraint violations
    if (err.code === '23505') {
      if (err.constraint === 'students_email_key') {
        return res.status(409).json({ success: false, message: 'A student with this email already exists' });
      }
      if (err.constraint === 'students_admission_no_key') {
        return res.status(409).json({ success: false, message: 'Admission number conflict. Please try again.' });
      }
    }

    res.status(500).json({ success: false, message: 'Server error while creating student' });
  }
};

// PUT /api/students/:id — Update student
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, course, year, date_of_birth, email, mobile, gender, address } = req.body;

    // Check if student exists
    const existing = await pool.query('SELECT * FROM students WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    // Handle photo: use new upload if provided, otherwise keep existing
    let photo_url = existing.rows[0].photo_url;
    if (req.file) {
      // Delete old photo if it exists
      if (photo_url) {
        const oldPhotoPath = path.join(__dirname, '../../', photo_url);
        if (fs.existsSync(oldPhotoPath)) {
          fs.unlinkSync(oldPhotoPath);
        }
      }
      photo_url = `/uploads/${req.file.filename}`;
    }

    const result = await pool.query(
      `UPDATE students 
       SET name = $1, course = $2, year = $3, date_of_birth = $4, email = $5, 
           mobile = $6, gender = $7, address = $8, photo_url = $9, updated_at = NOW()
       WHERE id = $10
       RETURNING *`,
      [name, course, parseInt(year, 10), date_of_birth, email, mobile, gender, address, photo_url, id]
    );

    // Log activity
    await logActivity('UPDATE', 'STUDENT', parseInt(id, 10), { name, changes: req.body });

    res.json({
      success: true,
      message: 'Student updated successfully',
      data: result.rows[0],
    });
  } catch (err) {
    console.error('Error updating student:', err);

    if (err.code === '23505' && err.constraint === 'students_email_key') {
      return res.status(409).json({ success: false, message: 'A student with this email already exists' });
    }

    res.status(500).json({ success: false, message: 'Server error while updating student' });
  }
};

// DELETE /api/students/:id — Delete student
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    // Fetch student before deleting (for logging and photo cleanup)
    const existing = await pool.query('SELECT * FROM students WHERE id = $1', [id]);
    if (existing.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }

    const student = existing.rows[0];

    // Delete photo file if it exists
    if (student.photo_url) {
      const photoPath = path.join(__dirname, '../../', student.photo_url);
      if (fs.existsSync(photoPath)) {
        fs.unlinkSync(photoPath);
      }
    }

    await pool.query('DELETE FROM students WHERE id = $1', [id]);

    // Log activity
    await logActivity('DELETE', 'STUDENT', parseInt(id, 10), {
      name: student.name,
      admission_no: student.admission_no,
    });

    res.json({
      success: true,
      message: 'Student deleted successfully',
    });
  } catch (err) {
    console.error('Error deleting student:', err);
    res.status(500).json({ success: false, message: 'Server error while deleting student' });
  }
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
};
