import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlineAcademicCap, HiOutlineArrowRight } from 'react-icons/hi2';
import { getSummary, getActivityLogs } from '../api/studentApi';
import DashboardStats from '../components/Analytics/DashboardStats';
import ActivityLog from '../components/ActivityLog/ActivityLog';
import Loader from '../components/UI/Loader';
import './Dashboard.css';

function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes, logsRes] = await Promise.all([
          getSummary(),
          getActivityLogs(10),
        ]);
        setSummary(summaryRes.data);
        setLogs(logsRes.data || []);
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <Loader text="Loading dashboard..." />;

  return (
    <div className="dashboard" id="dashboard-page">
      {/* Stats Cards */}
      <DashboardStats summary={summary} />

      <div className="dashboard__grid">
        {/* Course Distribution */}
        <div className="card animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="card-header">
            <h3>Course Distribution</h3>
          </div>
          <div className="card-body">
            {summary?.byCourse?.length > 0 ? (
              <div className="course-distribution">
                {summary.byCourse.map((item, i) => {
                  const total = summary.totalStudents || 1;
                  const percent = Math.round((parseInt(item.count) / total) * 100);
                  const colors = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444', '#3B82F6', '#8B5CF6', '#06B6D4', '#EC4899'];
                  return (
                    <div key={item.course} className="course-bar">
                      <div className="course-bar__header">
                        <span className="course-bar__name">{item.course}</span>
                        <span className="course-bar__count">{item.count} ({percent}%)</span>
                      </div>
                      <div className="course-bar__track">
                        <div
                          className="course-bar__fill"
                          style={{
                            width: `${percent}%`,
                            background: colors[i % colors.length],
                            animationDelay: `${i * 0.1}s`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-muted" style={{ textAlign: 'center', padding: '1rem' }}>No data available</p>
            )}
          </div>
        </div>

        {/* Activity Log */}
        <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <ActivityLog logs={logs} />
        </div>

        {/* Recent Students */}
        <div className="card animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <div className="card-header">
            <h3>Recently Added</h3>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/students')}>
              View all <HiOutlineArrowRight />
            </button>
          </div>
          <div className="recent-students">
            {summary?.recentStudents?.length > 0 ? (
              summary.recentStudents.map((student) => (
                <div
                  key={student.id}
                  className="recent-student-item"
                  onClick={() => navigate(`/students/${student.id}`)}
                >
                  <div className="avatar avatar-sm avatar-placeholder">
                    {student.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                  </div>
                  <div className="recent-student-item__info">
                    <p className="recent-student-item__name">{student.name}</p>
                    <p className="recent-student-item__detail">
                      {student.admission_no} · {student.course}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-muted" style={{ textAlign: 'center', padding: '1.5rem' }}>No students yet</p>
            )}
          </div>
        </div>

        {/* Year Distribution */}
        <div className="card animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
          <div className="card-header">
            <h3>Students by Year</h3>
          </div>
          <div className="card-body">
            {summary?.byYear?.length > 0 ? (
              <div className="year-grid">
                {summary.byYear.map((item) => (
                  <div key={item.year} className="year-chip">
                    <span className="year-chip__year">Year {item.year}</span>
                    <span className="year-chip__count">{item.count}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-muted" style={{ textAlign: 'center', padding: '1rem' }}>No data available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
