import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlineArrowLeft, HiOutlineUserPlus } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import { createStudent } from '../api/studentApi';
import StudentForm from '../components/StudentForm/StudentForm';

function AddStudent() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData) => {
    setLoading(true);
    try {
      const res = await createStudent(formData);
      toast.success(`${res.data.name} added successfully! (${res.data.admission_no})`);
      navigate('/students');
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to add student';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="add-student-page">
      <div className="page-header">
        <div>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate(-1)} style={{ marginBottom: '0.5rem' }}>
            <HiOutlineArrowLeft /> Back
          </button>
          <h1 className="page-title">
            <HiOutlineUserPlus className="icon" />
            Add New Student
          </h1>
          <p className="page-subtitle">Fill in the details below to register a new student</p>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <StudentForm
            onSubmit={handleSubmit}
            loading={loading}
            submitLabel="Add Student"
          />
        </div>
      </div>
    </div>
  );
}

export default AddStudent;
