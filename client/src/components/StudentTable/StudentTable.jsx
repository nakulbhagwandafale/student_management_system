import { useNavigate } from 'react-router-dom';
import { HiOutlineEye, HiOutlinePencilSquare, HiOutlineTrash } from 'react-icons/hi2';
import Pagination from '../UI/Pagination';
import './StudentTable.css';

const API_BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || '';

function StudentTable({ students, pagination, onPageChange, onDelete, loading }) {
  const navigate = useNavigate();

  const getInitials = (name) => {
    if (!name) return '?';
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  };

  const getPhotoUrl = (photoUrl) => {
    if (!photoUrl) return null;
    if (photoUrl.startsWith('http')) return photoUrl;
    return `${API_BASE_URL}${photoUrl}`;
  };

  if (!students || students.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <div className="icon">📋</div>
          <h3>No Students Found</h3>
          <p>No students match your search criteria. Try adjusting your filters or add a new student.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card student-table-card">
      <div className="table-wrapper">
        <table className="data-table" id="student-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Admission No</th>
              <th>Course</th>
              <th>Year</th>
              <th>Email</th>
              <th>Gender</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr
                key={student.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 0.03}s` }}
              >
                <td>
                  <div className="student-cell">
                    {student.photo_url ? (
                      <img
                        src={getPhotoUrl(student.photo_url)}
                        alt={student.name}
                        className="avatar avatar-sm"
                      />
                    ) : (
                      <div className="avatar avatar-sm avatar-placeholder">
                        {getInitials(student.name)}
                      </div>
                    )}
                    <span className="student-cell__name">{student.name}</span>
                  </div>
                </td>
                <td>
                  <span className="badge badge-primary">{student.admission_no}</span>
                </td>
                <td>{student.course}</td>
                <td>Year {student.year}</td>
                <td className="text-muted">{student.email}</td>
                <td>
                  <span className={`badge ${student.gender === 'Male' ? 'badge-info' : student.gender === 'Female' ? 'badge-success' : 'badge-warning'}`}>
                    {student.gender}
                  </span>
                </td>
                <td>
                  <div className="table-actions">
                    <button
                      className="btn btn-ghost btn-icon"
                      onClick={() => navigate(`/students/${student.id}`)}
                      title="View"
                      aria-label={`View ${student.name}`}
                    >
                      <HiOutlineEye />
                    </button>
                    <button
                      className="btn btn-ghost btn-icon"
                      onClick={() => navigate(`/students/${student.id}/edit`)}
                      title="Edit"
                      aria-label={`Edit ${student.name}`}
                    >
                      <HiOutlinePencilSquare />
                    </button>
                    <button
                      className="btn btn-ghost btn-icon table-actions__delete"
                      onClick={() => onDelete(student)}
                      title="Delete"
                      aria-label={`Delete ${student.name}`}
                    >
                      <HiOutlineTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination pagination={pagination} onPageChange={onPageChange} />
    </div>
  );
}

export default StudentTable;
