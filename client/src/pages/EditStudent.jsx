import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { HiOutlineArrowLeft, HiOutlinePencilSquare } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import { getStudentById, updateStudent } from '../api/studentApi';
import StudentForm from '../components/StudentForm/StudentForm';
import Loader from '../components/UI/Loader';

function EditStudent() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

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

  const handleSubmit = async (formData) => {
    setSubmitting(true);
    try {
      const res = await updateStudent(id, formData);
      toast.success(`${res.data.name} updated successfully!`);
      navigate(`/students/${id}`);
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to update student';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader text="Loading student data..." />;

  return (
    <div id="edit-student-page">
      <div className="page-header">
        <div>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: '0.5rem' }}>
            <HiOutlineArrowLeft /> Back
          </button>
          <h1 className="page-title">
            <HiOutlinePencilSquare className="icon" />
            Edit Student
          </h1>
          <p className="page-subtitle">
            Update details for {student?.name} ({student?.admission_no})
          </p>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <StudentForm
            initialData={student}
            onSubmit={handleSubmit}
            loading={submitting}
            submitLabel="Update Student"
          />
        </div>
      </div>
    </div>
  );
}

export default EditStudent;
