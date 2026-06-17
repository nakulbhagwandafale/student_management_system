import {
  HiOutlineAcademicCap,
  HiOutlineUserGroup,
  HiOutlineBookOpen,
  HiOutlineCalendarDays,
} from 'react-icons/hi2';
import './DashboardStats.css';

const statConfig = [
  {
    key: 'total',
    label: 'Total Students',
    icon: HiOutlineAcademicCap,
    gradient: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
    bg: 'rgba(79, 70, 229, 0.08)',
  },
  {
    key: 'courses',
    label: 'Active Courses',
    icon: HiOutlineBookOpen,
    gradient: 'linear-gradient(135deg, #10B981, #06B6D4)',
    bg: 'rgba(16, 185, 129, 0.08)',
  },
  {
    key: 'male',
    label: 'Male Students',
    icon: HiOutlineUserGroup,
    gradient: 'linear-gradient(135deg, #3B82F6, #6366F1)',
    bg: 'rgba(59, 130, 246, 0.08)',
  },
  {
    key: 'female',
    label: 'Female Students',
    icon: HiOutlineCalendarDays,
    gradient: 'linear-gradient(135deg, #F59E0B, #EF4444)',
    bg: 'rgba(245, 158, 11, 0.08)',
  },
];

function DashboardStats({ summary }) {
  if (!summary) return null;

  const getStatValue = (key) => {
    switch (key) {
      case 'total':
        return summary.totalStudents || 0;
      case 'courses':
        return summary.byCourse?.length || 0;
      case 'male':
        return summary.byGender?.find((g) => g.gender === 'Male')?.count || 0;
      case 'female':
        return summary.byGender?.find((g) => g.gender === 'Female')?.count || 0;
      default:
        return 0;
    }
  };

  return (
    <div className="dashboard-stats" id="dashboard-stats">
      {statConfig.map((stat, index) => (
        <div
          key={stat.key}
          className="stat-card card animate-fade-in-up"
          style={{ animationDelay: `${index * 0.08}s` }}
        >
          <div className="stat-card__icon" style={{ background: stat.bg }}>
            <stat.icon style={{ color: stat.gradient.includes('#4F46E5') ? '#4F46E5' : stat.gradient.includes('#10B981') ? '#10B981' : stat.gradient.includes('#3B82F6') ? '#3B82F6' : '#F59E0B' }} />
          </div>
          <div className="stat-card__content">
            <p className="stat-card__label">{stat.label}</p>
            <h2 className="stat-card__value">{getStatValue(stat.key)}</h2>
          </div>
          <div className="stat-card__accent" style={{ background: stat.gradient }} />
        </div>
      ))}
    </div>
  );
}

export default DashboardStats;
