import { NavLink, useLocation } from 'react-router-dom';
import {
  HiOutlineHome,
  HiOutlineAcademicCap,
  HiOutlineUserPlus,
  HiOutlineChartBar,
} from 'react-icons/hi2';
import './Sidebar.css';

const navItems = [
  { to: '/', icon: HiOutlineHome, label: 'Dashboard' },
  { to: '/students', icon: HiOutlineAcademicCap, label: 'Students' },
  { to: '/students/add', icon: HiOutlineUserPlus, label: 'Add Student' },
];

function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}

      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        {/* Logo Area */}
        <div className="sidebar-logo">
          <div className="sidebar-logo__icon">
            <HiOutlineChartBar />
          </div>
          <div className="sidebar-logo__text">
            <h2>SMS</h2>
            <span>Student Management</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          <div className="sidebar-nav__label">Main Menu</div>
          {navItems.map((item) => {
            // Custom active logic to ensure "Students" is active for details/edit, but NOT for "Add Student"
            const isItemActive =
              item.to === '/'
                ? location.pathname === '/'
                : item.to === '/students'
                ? location.pathname === '/students' || (location.pathname.startsWith('/students/') && location.pathname !== '/students/add')
                : location.pathname === item.to;

            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`sidebar-nav__item ${isItemActive ? 'sidebar-nav__item--active' : ''}`}
                onClick={onClose}
              >
                <item.icon className="sidebar-nav__icon" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <div className="sidebar-footer__badge">
            <HiOutlineAcademicCap />
            <span>Pillai University</span>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
