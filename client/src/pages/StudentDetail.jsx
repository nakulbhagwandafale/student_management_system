import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  HiOutlineArrowLeft,
  HiOutlinePencilSquare,
  HiOutlineTrash,
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineMapPin,
  HiOutlineCalendarDays,
  HiOutlineAcademicCap,
  HiOutlineIdentification,
} from 'react-icons/hi2';
import toast from 'react-hot-toast';
import { getStudentById, deleteStudent } from '../api/studentApi';
import ConfirmDialog from '../components/UI/ConfirmDialog';
import Loader from '../components/UI/Loader';
import './StudentDetail.css';

const API_BASE_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || '';

function StudentDetail() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDelete, setShowDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await getStudentById(id);
        setStudent(res.data);
      } catch (err) {
        toast.error('Student not found');
        navigate('/students');
      } finally {
        setLoading(false);
      }
    };
    fetchStudent();
  }, [id, navigate]);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteStudent(id);
      toast.success(`${student.name} has been deleted`);
      navigate('/students');
    } catch (err) {
      toast.error('Failed to delete student');
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Loader text="Loading student details..." />;
  if (!student) return null;

  const getPhotoUrl = (photoUrl) => {
    if (!photoUrl) return null;
    if (photoUrl.startsWith('http')) return photoUrl;
    return `${API_BASE_URL}${photoUrl}`;
  };

  const getInitials = (name) =>
    name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });

  return (
    <div className="student-detail" id="student-detail-page">
      <div className="page-header">
        <div>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/students')} style={{ marginBottom: '0.5rem' }}>
            <HiOutlineArrowLeft /> Back to Students
          </button>
          <h1 className="page-title">Student Details</h1>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className="btn btn-primary" onClick={() => navigate(`/students/${id}/edit`)}>
            <HiOutlinePencilSquare /> Edit
          </button>
          <button className="btn btn-danger" onClick={() => setShowDelete(true)}>
            <HiOutlineTrash /> Delete
          </button>
        </div>
      </div>

      <div className="student-detail__layout">
        {/* Profile Card */}
        <div className="card student-detail__profile animate-fade-in-up">
          <div className="student-detail__profile-header">
            {student.photo_url ? (
              <img
                src={getPhotoUrl(student.photo_url)}
                alt={student.name}
                className="avatar avatar-xl"
              />
            ) : (
              <div className="avatar avatar-xl avatar-placeholder">
                {getInitials(student.name)}
              </div>
            )}
            <h2 className="student-detail__name">{student.name}</h2>
            <span className="badge badge-primary" style={{ fontSize: '0.8125rem', padding: '0.375rem 0.875rem' }}>
              {student.admission_no}
            </span>
          </div>
          <div className="student-detail__badges">
            <span className={`badge ${student.gender === 'Male' ? 'badge-info' : student.gender === 'Female' ? 'badge-success' : 'badge-warning'}`}>
              {student.gender}
            </span>
            <span className="badge badge-primary">Year {student.year}</span>
          </div>
        </div>

        {/* Details Card */}
        <div className="card student-detail__info animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="card-header">
            <h3>Student Information</h3>
          </div>
          <div className="card-body">
            <div className="detail-grid">
              <div className="detail-item">
                <div className="detail-item__icon"><HiOutlineAcademicCap /></div>
                <div>
                  <p className="detail-item__label">Course</p>
                  <p className="detail-item__value">{student.course}</p>
                </div>
              </div>
              <div className="detail-item">
                <div className="detail-item__icon"><HiOutlineIdentification /></div>
                <div>
                  <p className="detail-item__label">Admission Number</p>
                  <p className="detail-item__value">{student.admission_no}</p>
                </div>
              </div>
              <div className="detail-item">
                <div className="detail-item__icon"><HiOutlineCalendarDays /></div>
                <div>
                  <p className="detail-item__label">Date of Birth</p>
                  <p className="detail-item__value">{formatDate(student.date_of_birth)}</p>
                </div>
              </div>
              <div className="detail-item">
                <div className="detail-item__icon"><HiOutlineEnvelope /></div>
                <div>
                  <p className="detail-item__label">Email Address</p>
                  <p className="detail-item__value">{student.email}</p>
                </div>
              </div>
              <div className="detail-item">
                <div className="detail-item__icon"><HiOutlinePhone /></div>
                <div>
                  <p className="detail-item__label">Mobile Number</p>
                  <p className="detail-item__value">{student.mobile}</p>
                </div>
              </div>
              <div className="detail-item detail-item--full">
                <div className="detail-item__icon"><HiOutlineMapPin /></div>
                <div>
                  <p className="detail-item__label">Address</p>
                  <p className="detail-item__value">{student.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Metadata Card */}
        <div className="card student-detail__meta animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="card-header">
            <h3>Record Information</h3>
          </div>
          <div className="card-body">
            <div className="detail-grid">
              <div className="detail-item">
                <div className="detail-item__icon"><HiOutlineCalendarDays /></div>
                <div>
                  <p className="detail-item__label">Created At</p>
                  <p className="detail-item__value">{formatDate(student.created_at)}</p>
                </div>
              </div>
              <div className="detail-item">
                <div className="detail-item__icon"><HiOutlineCalendarDays /></div>
                <div>
                  <p className="detail-item__label">Last Updated</p>
                  <p className="detail-item__value">{formatDate(student.updated_at)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showDelete}
        onClose={() => setShowDelete(false)}
        onConfirm={handleDelete}
        title="Delete Student"
        message={`Are you sure you want to delete "${student.name}" (${student.admission_no})? This action cannot be undone.`}
        loading={deleting}
      />
    </div>
  );
}

export default StudentDetail;
