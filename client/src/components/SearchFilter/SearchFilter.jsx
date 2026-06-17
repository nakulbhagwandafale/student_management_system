import { useState, useEffect } from 'react';
import { HiOutlineMagnifyingGlass, HiOutlineFunnel, HiOutlineXMark } from 'react-icons/hi2';
import { getCourses } from '../../api/studentApi';
import './SearchFilter.css';

function SearchFilter({ filters, onFilterChange }) {
  const [courses, setCourses] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    getCourses()
      .then((res) => setCourses(res.data || []))
      .catch(() => {});
  }, []);

  const handleSearchChange = (e) => {
    onFilterChange({ ...filters, search: e.target.value, page: 1 });
  };

  const handleFilterChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value, page: 1 });
  };

  const clearFilters = () => {
    onFilterChange({ search: '', course: '', year: '', gender: '', page: 1 });
    setShowFilters(false);
  };

  const hasActiveFilters = filters.course || filters.year || filters.gender;

  return (
    <div className="search-filter" id="search-filter-bar">
      <div className="search-filter__top">
        <div className="search-filter__search">
          <HiOutlineMagnifyingGlass className="search-filter__search-icon" />
          <input
            type="text"
            className="search-filter__input"
            placeholder="Search by name, email, or admission no..."
            value={filters.search || ''}
            onChange={handleSearchChange}
            id="search-input"
          />
          {filters.search && (
            <button
              className="search-filter__clear-search"
              onClick={() => onFilterChange({ ...filters, search: '', page: 1 })}
              aria-label="Clear search"
            >
              <HiOutlineXMark />
            </button>
          )}
        </div>
        <button
          className={`btn btn-secondary search-filter__toggle ${hasActiveFilters ? 'search-filter__toggle--active' : ''}`}
          onClick={() => setShowFilters(!showFilters)}
          id="filter-toggle"
        >
          <HiOutlineFunnel />
          Filters
          {hasActiveFilters && <span className="search-filter__badge">{[filters.course, filters.year, filters.gender].filter(Boolean).length}</span>}
        </button>
      </div>

      {showFilters && (
        <div className="search-filter__filters animate-fade-in-down">
          <div className="search-filter__group">
            <label className="form-label">Course</label>
            <select
              className="form-select"
              value={filters.course || ''}
              onChange={(e) => handleFilterChange('course', e.target.value)}
              id="filter-course"
            >
              <option value="">All Courses</option>
              {courses.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="search-filter__group">
            <label className="form-label">Year</label>
            <select
              className="form-select"
              value={filters.year || ''}
              onChange={(e) => handleFilterChange('year', e.target.value)}
              id="filter-year"
            >
              <option value="">All Years</option>
              {[1, 2, 3, 4, 5, 6].map((y) => (
                <option key={y} value={y}>Year {y}</option>
              ))}
            </select>
          </div>
          <div className="search-filter__group">
            <label className="form-label">Gender</label>
            <select
              className="form-select"
              value={filters.gender || ''}
              onChange={(e) => handleFilterChange('gender', e.target.value)}
              id="filter-gender"
            >
              <option value="">All</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          {hasActiveFilters && (
            <button className="btn btn-ghost search-filter__clear" onClick={clearFilters}>
              <HiOutlineXMark /> Clear all
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchFilter;
