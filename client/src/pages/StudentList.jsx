import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlineUserPlus } from 'react-icons/hi2';
import toast from 'react-hot-toast';
import { getStudents, deleteStudent } from '../api/studentApi';
import SearchFilter from '../components/SearchFilter/SearchFilter';
import StudentTable from '../components/StudentTable/StudentTable';
import ConfirmDialog from '../components/UI/ConfirmDialog';
import Loader from '../components/UI/Loader';

function StudentList() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    course: '',
    year: '',
    gender: '',
    page: 1,
  });

  // Delete state
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchStudents = useCallback(async () => {
    try {
      setLoading(true);
      const params = { ...filters, limit: 10 };
      // Remove empty params
      Object.keys(params).forEach((key) => {
        if (!params[key]) delete params[key];
      });
      const res = await getStudents(params);
      setStudents(res.data || []);
      setPagination(res.pagination);
    } catch (err) {
      toast.error('Failed to load students');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handlePageChange = (page) => {
    setFilters((prev) => ({ ...prev, page }));
  };

  const handleDeleteClick = (student) => {
    setDeleteTarget(student);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteStudent(deleteTarget.id);
      toast.success(`${deleteTarget.name} has been deleted`);
      setDeleteTarget(null);
      fetchStudents();
    } catch (err) {
      toast.error('Failed to delete student');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div id="student-list-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Student Directory</h1>
          <p className="page-subtitle">
            {pagination ? `${pagination.totalRecords} students enrolled` : 'Loading...'}
          </p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => navigate('/students/add')}
          id="add-student-btn"
        >
          <HiOutlineUserPlus />
          Add Student
        </button>
      </div>

      <SearchFilter filters={filters} onFilterChange={handleFilterChange} />

      {loading ? (
        <Loader text="Fetching students..." />
      ) : (
        <StudentTable
          students={students}
          pagination={pagination}
          onPageChange={handlePageChange}
          onDelete={handleDeleteClick}
          loading={loading}
        />
      )}

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Student"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone and all their data will be permanently removed.`}
        loading={deleting}
      />
    </div>
  );
}

export default StudentList;
