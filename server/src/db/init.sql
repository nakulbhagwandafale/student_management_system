-- ============================================
-- Student Management System - Database Schema
-- ============================================

-- Create admission number sequence
CREATE SEQUENCE IF NOT EXISTS admission_seq START 1;

-- Create students table
CREATE TABLE IF NOT EXISTS students (
    id SERIAL PRIMARY KEY,
    admission_no VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    course VARCHAR(100) NOT NULL,
    year INTEGER NOT NULL CHECK (year >= 1 AND year <= 6),
    date_of_birth DATE NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    mobile VARCHAR(15) NOT NULL,
    gender VARCHAR(10) NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
    address TEXT NOT NULL,
    photo_url VARCHAR(255),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create activity logs table (Bonus Feature)
CREATE TABLE IF NOT EXISTS activity_logs (
    id SERIAL PRIMARY KEY,
    action VARCHAR(50) NOT NULL,
    entity VARCHAR(50) NOT NULL,
    entity_id INTEGER,
    details JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================
-- Indexes for Performance (Bonus Feature)
-- ============================================

CREATE INDEX IF NOT EXISTS idx_students_admission_no ON students(admission_no);
CREATE INDEX IF NOT EXISTS idx_students_name ON students(name);
CREATE INDEX IF NOT EXISTS idx_students_course ON students(course);
CREATE INDEX IF NOT EXISTS idx_students_email ON students(email);
CREATE INDEX IF NOT EXISTS idx_activity_logs_created_at ON activity_logs(created_at DESC);

-- ============================================
-- Seed Data (5 sample students for demo)
-- ============================================

INSERT INTO students (admission_no, name, course, year, date_of_birth, email, mobile, gender, address)
VALUES
  ('ADM20260001', 'Aarav Sharma', 'Computer Science', 2, '2004-03-15', 'aarav.sharma@email.com', '9876543210', 'Male', '12, MG Road, Panvel, Maharashtra 410206'),
  ('ADM20260002', 'Priya Patel', 'Information Technology', 1, '2005-07-22', 'priya.patel@email.com', '9876543211', 'Female', '45, Station Road, Kharghar, Maharashtra 410210'),
  ('ADM20260003', 'Rohan Deshmukh', 'Mechanical Engineering', 3, '2003-11-08', 'rohan.deshmukh@email.com', '9876543212', 'Male', '78, Hill View, Vashi, Maharashtra 400703'),
  ('ADM20260004', 'Sneha Kulkarni', 'Electronics Engineering', 2, '2004-01-30', 'sneha.kulkarni@email.com', '9876543213', 'Female', '23, Lake Side, Nerul, Maharashtra 400706'),
  ('ADM20260005', 'Vikram Singh', 'Civil Engineering', 4, '2002-09-14', 'vikram.singh@email.com', '9876543214', 'Male', '56, Garden View, Airoli, Maharashtra 400708')
ON CONFLICT (admission_no) DO NOTHING;

-- Update the sequence to start after the seed data
SELECT setval('admission_seq', 5);
