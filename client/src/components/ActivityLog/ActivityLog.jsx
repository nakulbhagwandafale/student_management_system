import {
  HiOutlinePlusCircle,
  HiOutlinePencilSquare,
  HiOutlineTrash,
  HiOutlineClock,
} from 'react-icons/hi2';
import './ActivityLog.css';

const actionIcons = {
  CREATE: { icon: HiOutlinePlusCircle, color: 'var(--success)', bg: 'var(--success-bg)' },
  UPDATE: { icon: HiOutlinePencilSquare, color: 'var(--info)', bg: 'var(--info-bg)' },
  DELETE: { icon: HiOutlineTrash, color: 'var(--danger)', bg: 'var(--danger-bg)' },
};

function ActivityLog({ logs }) {
  if (!logs || logs.length === 0) {
    return (
      <div className="card">
        <div className="card-header">
          <h3>Recent Activity</h3>
        </div>
        <div className="empty-state" style={{ padding: '2rem' }}>
          <HiOutlineClock style={{ fontSize: '2rem', color: 'var(--text-muted)', opacity: 0.5 }} />
          <p style={{ marginTop: '0.5rem' }}>No recent activity</p>
        </div>
      </div>
    );
  }

  const formatTime = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffMin = Math.floor(diffMs / 60000);
    const diffHr = Math.floor(diffMs / 3600000);
    const diffDay = Math.floor(diffMs / 86400000);

    if (diffMin < 1) return 'Just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    if (diffHr < 24) return `${diffHr}h ago`;
    if (diffDay < 7) return `${diffDay}d ago`;
    return date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  };

  const getDescription = (log) => {
    const details = log.details || {};
    const name = details.name || 'a student';
    switch (log.action) {
      case 'CREATE': return `Added new student: ${name}`;
      case 'UPDATE': return `Updated student: ${name}`;
      case 'DELETE': return `Deleted student: ${name}`;
      default: return `${log.action} on ${log.entity}`;
    }
  };

  return (
    <div className="card activity-log" id="activity-log">
      <div className="card-header">
        <h3>Recent Activity</h3>
        <span className="badge badge-primary">{logs.length}</span>
      </div>
      <div className="activity-log__list">
        {logs.slice(0, 10).map((log, index) => {
          const config = actionIcons[log.action] || actionIcons.CREATE;
          const Icon = config.icon;
          return (
            <div
              key={log.id}
              className="activity-log__item animate-fade-in-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="activity-log__icon" style={{ background: config.bg, color: config.color }}>
                <Icon />
              </div>
              <div className="activity-log__content">
                <p className="activity-log__desc">{getDescription(log)}</p>
                <span className="activity-log__time">{formatTime(log.created_at)}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ActivityLog;
