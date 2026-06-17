const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { studentValidationRules, validate } = require('../middleware/validate');
const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} = require('../controllers/studentController');

// GET /api/students — Fetch all students (with pagination, search, filter)
router.get('/', getAllStudents);

// GET /api/students/:id — Fetch single student
router.get('/:id', getStudentById);

// POST /api/students — Add new student (with photo upload)
router.post('/', upload.single('photo'), studentValidationRules(), validate, createStudent);

// PUT /api/students/:id — Update student (with optional photo upload)
router.put('/:id', upload.single('photo'), studentValidationRules(), validate, updateStudent);

// DELETE /api/students/:id — Delete student
router.delete('/:id', deleteStudent);

module.exports = router;
