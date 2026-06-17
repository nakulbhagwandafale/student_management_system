import { useState, useRef, useEffect } from 'react';
import { HiOutlineCloudArrowUp, HiOutlineXMark, HiOutlineCamera } from 'react-icons/hi2';
import './StudentForm.css';

const initialFormState = {
  name: '',
  course: '',
  year: '',
  date_of_birth: '',
  email: '',
  mobile: '',
  gender: '',
  address: '',
};

const courseOptions = [
  'Computer Science',
  'Information Technology',
  'Mechanical Engineering',
  'Electronics Engineering',
  'Civil Engineering',
  'Electrical Engineering',
  'Chemical Engineering',
  'Biotechnology',
  'Data Science',
  'Artificial Intelligence',
];

function StudentForm({ initialData, onSubmit, loading, submitLabel = 'Submit' }) {
  const [form, setForm] = useState(initialFormState);
  const [errors, setErrors] = useState({});
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (initialData) {
      setForm({
        name: initialData.name || '',
        course: initialData.course || '',
        year: initialData.year?.toString() || '',
        date_of_birth: initialData.date_of_birth ? initialData.date_of_birth.split('T')[0] : '',
        email: initialData.email || '',
        mobile: initialData.mobile || '',
        gender: initialData.gender || '',
        address: initialData.address || '',
      });
      if (initialData.photo_url) {
        const baseUrl = import.meta.env.VITE_API_URL?.replace('/api', '') || '';
        setPhotoPreview(initialData.photo_url.startsWith('http') ? initialData.photo_url : `${baseUrl}${initialData.photo_url}`);
      }
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    else if (form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters';
    
    if (!form.course) errs.course = 'Course is required';
    if (!form.year) errs.year = 'Year is required';
    if (!form.date_of_birth) errs.date_of_birth = 'Date of birth is required';
    
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email format';
    
    if (!form.mobile.trim()) errs.mobile = 'Mobile number is required';
    else if (!/^[0-9]{10,15}$/.test(form.mobile)) errs.mobile = 'Mobile must be 10-15 digits';
    
    if (!form.gender) errs.gender = 'Gender is required';
    if (!form.address.trim()) errs.address = 'Address is required';

    if (!photo && !photoPreview) errs.photo = 'please upload the student photo';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, photo: 'File size exceeds 5MB limit' }));
        return;
      }
      setPhoto(file);
      setPhotoPreview(URL.createObjectURL(file));
      setErrors((prev) => ({ ...prev, photo: '' }));
    }
  };

  const removePhoto = () => {
    setPhoto(null);
    setPhotoPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, photo: 'File size exceeds 5MB limit' }));
        return;
      }
      setPhoto(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const formData = new FormData();
    Object.keys(form).forEach((key) => {
      formData.append(key, form[key]);
    });
    if (photo) {
      formData.append('photo', photo);
    }
    onSubmit(formData);
  };

  return (
    <form className="student-form" onSubmit={handleSubmit} id="student-form" noValidate>
      {/* Photo Upload */}
      <div className="student-form__photo-section">
        <div
          className={`student-form__dropzone ${photoPreview ? 'student-form__dropzone--has-photo' : ''}`}
          onClick={() => fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
        >
          {photoPreview ? (
            <div className="student-form__photo-preview">
              <img src={photoPreview} alt="Preview" />
              <button
                type="button"
                className="student-form__photo-remove"
                onClick={(e) => { e.stopPropagation(); removePhoto(); }}
                aria-label="Remove photo"
              >
                <HiOutlineXMark />
              </button>
            </div>
          ) : (
            <div className="student-form__dropzone-content">
              <HiOutlineCloudArrowUp className="student-form__dropzone-icon" />
              <p className="student-form__dropzone-text">
                Drag & drop a photo or <span>browse</span>
              </p>
              <p className="student-form__dropzone-hint">JPEG, PNG, GIF, WebP — Max 5MB</p>
            </div>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp"
          onChange={handlePhotoChange}
          style={{ display: 'none' }}
          id="photo-upload"
        />
        {errors.photo && <p className="form-error">{errors.photo}</p>}
      </div>

      {/* Form Fields */}
      <div className="student-form__grid">
        {/* Name */}
        <div className="form-group">
          <label className="form-label" htmlFor="name">Full Name <span className="required">*</span></label>
          <input
            id="name"
            name="name"
            type="text"
            className={`form-input ${errors.name ? 'error' : ''}`}
            placeholder="Enter full name"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <p className="form-error">{errors.name}</p>}
        </div>

        {/* Email */}
        <div className="form-group">
          <label className="form-label" htmlFor="email">Email Address <span className="required">*</span></label>
          <input
            id="email"
            name="email"
            type="email"
            className={`form-input ${errors.email ? 'error' : ''}`}
            placeholder="student@email.com"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <p className="form-error">{errors.email}</p>}
        </div>

        {/* Course */}
        <div className="form-group">
          <label className="form-label" htmlFor="course">Course <span className="required">*</span></label>
          <select
            id="course"
            name="course"
            className={`form-select ${errors.course ? 'error' : ''}`}
            value={form.course}
            onChange={handleChange}
          >
            <option value="">Select Course</option>
            {courseOptions.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {errors.course && <p className="form-error">{errors.course}</p>}
        </div>

        {/* Year */}
        <div className="form-group">
          <label className="form-label" htmlFor="year">Year <span className="required">*</span></label>
          <select
            id="year"
            name="year"
            className={`form-select ${errors.year ? 'error' : ''}`}
            value={form.year}
            onChange={handleChange}
          >
            <option value="">Select Year</option>
            {[1, 2, 3, 4, 5, 6].map((y) => (
              <option key={y} value={y}>Year {y}</option>
            ))}
          </select>
          {errors.year && <p className="form-error">{errors.year}</p>}
        </div>

        {/* Date of Birth */}
        <div className="form-group">
          <label className="form-label" htmlFor="date_of_birth">Date of Birth <span className="required">*</span></label>
          <input
            id="date_of_birth"
            name="date_of_birth"
            type="date"
            className={`form-input ${errors.date_of_birth ? 'error' : ''}`}
            value={form.date_of_birth}
            onChange={handleChange}
          />
          {errors.date_of_birth && <p className="form-error">{errors.date_of_birth}</p>}
        </div>

        {/* Mobile */}
        <div className="form-group">
          <label className="form-label" htmlFor="mobile">Mobile Number <span className="required">*</span></label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            className={`form-input ${errors.mobile ? 'error' : ''}`}
            placeholder="9876543210"
            value={form.mobile}
            onChange={handleChange}
          />
          {errors.mobile && <p className="form-error">{errors.mobile}</p>}
        </div>

        {/* Gender */}
        <div className="form-group">
          <label className="form-label" htmlFor="gender">Gender <span className="required">*</span></label>
          <select
            id="gender"
            name="gender"
            className={`form-select ${errors.gender ? 'error' : ''}`}
            value={form.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <p className="form-error">{errors.gender}</p>}
        </div>

        {/* Address — full width */}
        <div className="form-group student-form__full-width">
          <label className="form-label" htmlFor="address">Address <span className="required">*</span></label>
          <textarea
            id="address"
            name="address"
            className={`form-textarea ${errors.address ? 'error' : ''}`}
            placeholder="Enter full address"
            value={form.address}
            onChange={handleChange}
            rows={3}
          />
          {errors.address && <p className="form-error">{errors.address}</p>}
        </div>
      </div>

      {/* Submit */}
      <div className="student-form__actions">
        <button type="submit" className="btn btn-primary btn-lg" disabled={loading} id="submit-btn">
          {loading ? (
            <>
              <span className="spinner spinner-sm" />
              Saving...
            </>
          ) : (
            submitLabel
          )}
        </button>
      </div>
    </form>
  );
}

export default StudentForm;
