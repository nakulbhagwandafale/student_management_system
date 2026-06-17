import { useLocation } from 'react-router-dom';
import { HiOutlineBars3, HiOutlineAcademicCap } from 'react-icons/hi2';
import './Header.css';

const pageTitles = {
  '/': 'Dashboard',
  '/students': 'Student Directory',
  '/students/add': 'Add New Student',
};

function Header({ onMenuToggle }) {
  const location = useLocation();

  const getTitle = () => {
    if (location.pathname.match(/^\/students\/\d+\/edit$/)) return 'Edit Student';
    if (location.pathname.match(/^\/students\/\d+$/)) return 'Student Details';
    return pageTitles[location.pathname] || 'Student Management';
  };

  return (
    <header className="header" id="main-header">
      <div className="header__left">
        <button className="header__menu-btn" onClick={onMenuToggle} aria-label="Toggle menu">
          <HiOutlineBars3 />
        </button>
        <div>
          <h1 className="header__title">{getTitle()}</h1>
          <p className="header__subtitle">
            {new Date().toLocaleDateString('en-IN', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
      </div>
      <div className="header__right" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
        <HiOutlineAcademicCap style={{ fontSize: '1.25rem', color: 'var(--primary)' }} />
        <span style={{ fontWeight: '500', fontSize: '0.9375rem', color: 'var(--text-primary)' }}>Pillai University</span>
      </div>
    </header>
  );
}

export default Header;
