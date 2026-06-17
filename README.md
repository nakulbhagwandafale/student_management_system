# Student Management System

A full-stack web application for managing student records, built with **React**, **Express.js**, and **PostgreSQL**.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat&logo=postgresql&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=flat&logo=express&logoColor=white)

## Features

### Core Features
- ✅ **CRUD Operations** — Create, Read, Update, Delete student records
- ✅ **Auto-generated Admission Numbers** — Sequential format: `ADM20260001`, `ADM20260002`, etc.
- ✅ **Photo Upload** — Drag-and-drop student photo upload with preview
- ✅ **Server-side Pagination** — Efficient loading with 10 records per page
- ✅ **Search** — Search by name, email, or admission number
- ✅ **Filters** — Filter by course, year, and gender
- ✅ **Input Validation** — Both client-side and server-side validation using `express-validator`

### Bonus Features
- ✅ **Analytics Dashboard** — Total students, course distribution bar chart, gender ratio, year breakdown
- ✅ **Activity Logging** — All CRUD operations logged with timestamps to `activity_logs` table
- ✅ **Recent Activity Feed** — Live feed of create/update/delete actions
- ✅ **Database Indexes** — Performance indexes on `admission_no`, `name`, `course`, `email`
- ✅ **Responsive Design** — Mobile-first with collapsible sidebar
- ✅ **Toast Notifications** — Success/error feedback for all operations
- ✅ **Delete Confirmation** — Animated modal to prevent accidental deletions
- ✅ **Premium UI** — Professional design with Inter font, gradient accents, micro-animations

## Tech Stack

| Layer      | Technology                                           |
|------------|------------------------------------------------------|
| Frontend   | React 19, Vite, React Router, Axios, React Hot Toast |
| Backend    | Express.js, Node.js                                  |
| Database   | PostgreSQL                                           |
| Validation | express-validator (server), custom (client)          |
| File Upload| Multer                                               |
| Styling    | Vanilla CSS with CSS Variables (design tokens)       |

## Project Structure

```
student_management_system/
├── client/                  # React frontend (Vite)
│   ├── src/
│   │   ├── api/             # Axios API client
│   │   ├── components/      # Reusable UI components
│   │   │   ├── Layout/      # Sidebar, Header, Layout wrapper
│   │   │   ├── UI/          # Modal, Pagination, Loader, ConfirmDialog
│   │   │   ├── StudentForm/ # Add/Edit form with validation
│   │   │   ├── StudentTable/# Data table with actions
│   │   │   ├── SearchFilter/# Search bar + filter dropdowns
│   │   │   ├── Analytics/   # Dashboard stat cards
│   │   │   └── ActivityLog/ # Activity feed component
│   │   ├── pages/           # Route-level page components
│   │   └── index.css        # Design system (CSS variables)
│   └── package.json
├── server/                  # Express.js backend
│   ├── src/
│   │   ├── config/          # Database connection (pg pool)
│   │   ├── controllers/     # Business logic
│   │   ├── middleware/       # Upload, validation, activity logging
│   │   ├── routes/          # REST API routes
│   │   ├── utils/           # Admission number generator
│   │   ├── db/              # SQL schema + seed data
│   │   └── index.js         # Server entry point
│   ├── uploads/             # Stored student photos
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites
- **Node.js** v18+ installed
- **PostgreSQL** v14+ installed and running

### 1. Database Setup

```bash
# Create the database
psql -U postgres -c "CREATE DATABASE student_management;"

# Initialize tables and seed data
psql -U postgres -d student_management -f server/src/db/init.sql
```

### 2. Backend Setup

```bash
cd server

# Install dependencies
npm install

# Configure environment variables
# Edit .env and set your PostgreSQL password
# DB_PASSWORD=your_actual_password

# Start the server
npm run dev
```

The server runs at `http://localhost:5000`.

### 3. Frontend Setup

```bash
cd client

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend runs at `http://localhost:5173`.

## API Endpoints

| Method   | Endpoint                        | Description                                |
|----------|---------------------------------|--------------------------------------------|
| `GET`    | `/api/students`                 | Fetch all students (pagination, search, filter) |
| `GET`    | `/api/students/:id`             | Fetch single student                       |
| `POST`   | `/api/students`                 | Add new student (multipart/form-data)      |
| `PUT`    | `/api/students/:id`             | Update student                             |
| `DELETE` | `/api/students/:id`             | Delete student                             |
| `GET`    | `/api/analytics/summary`        | Dashboard statistics                       |
| `GET`    | `/api/analytics/activity-logs`  | Recent activity logs                       |
| `GET`    | `/api/analytics/courses`        | List unique courses                        |
| `GET`    | `/api/health`                   | Health check                               |

### Query Parameters (`GET /api/students`)
- `page` — Page number (default: 1)
- `limit` — Records per page (default: 10, max: 100)
- `search` — Searches name, email, admission_no (ILIKE)
- `course` — Filter by exact course name
- `year` — Filter by year (1–6)
- `gender` — Filter by gender (Male, Female, Other)
- `sortBy` — Sort column (name, admission_no, course, year, created_at, email)
- `sortOrder` — ASC or DESC (default: DESC)

## Database Schema

### `students` Table
| Column         | Type           | Constraints                      |
|----------------|----------------|----------------------------------|
| id             | SERIAL         | PRIMARY KEY                      |
| admission_no   | VARCHAR(20)    | UNIQUE, NOT NULL                 |
| name           | VARCHAR(100)   | NOT NULL                         |
| course         | VARCHAR(100)   | NOT NULL                         |
| year           | INTEGER        | CHECK (1–6), NOT NULL            |
| date_of_birth  | DATE           | NOT NULL                         |
| email          | VARCHAR(150)   | UNIQUE, NOT NULL                 |
| mobile         | VARCHAR(15)    | NOT NULL                         |
| gender         | VARCHAR(10)    | CHECK (Male/Female/Other)        |
| address        | TEXT           | NOT NULL                         |
| photo_url      | VARCHAR(255)   | NULLABLE                         |
| created_at     | TIMESTAMPTZ    | DEFAULT NOW()                    |
| updated_at     | TIMESTAMPTZ    | DEFAULT NOW()                    |

### `activity_logs` Table (Bonus)
| Column     | Type         | Constraints   |
|------------|-------------|---------------|
| id         | SERIAL      | PRIMARY KEY    |
| action     | VARCHAR(50) | NOT NULL       |
| entity     | VARCHAR(50) | NOT NULL       |
| entity_id  | INTEGER     | NULLABLE       |
| details    | JSONB       | NULLABLE       |
| created_at | TIMESTAMPTZ | DEFAULT NOW()  |

## Production Deployment Guide

This application is fully configured for deployment on modern, free-tier cloud providers. 

### 1. Database (Neon Serverless Postgres)
1. Create a free Postgres database at [Neon.tech](https://neon.tech/).
2. Copy the Connection String.
3. Run the SQL script located in `server/src/db/init.sql` using Neon's SQL Editor to set up the tables and initial seed data.

### 2. Backend (Render)
1. Connect your GitHub repository to [Render.com](https://render.com/) as a **Web Service**.
2. **Root Directory:** `server`
3. **Build Command:** `npm install`
4. **Start Command:** `npm run start`
5. **Environment Variables:**
   - `DATABASE_URL`: Your Neon Connection String
   - `NODE_ENV`: `production`
   - `FRONTEND_URL`: The URL of your Vercel deployment (added after step 3)

### 3. Frontend (Vercel)
1. Connect your GitHub repository to [Vercel.com](https://vercel.com/) as a new Project.
2. **Framework Preset:** `Vite`
3. **Root Directory:** `client`
4. **Environment Variables:**
   - `VITE_API_URL`: Your deployed Render backend URL (must append `/api` at the end, e.g., `https://your-backend.onrender.com/api`)

Once the frontend is deployed, copy the Vercel URL and add it as the `FRONTEND_URL` environment variable on your Render backend to configure the CORS security policy.

## Author

**Nakul Dafale**

Built for the Junior Full Stack Developer assessment at Pillai University.
