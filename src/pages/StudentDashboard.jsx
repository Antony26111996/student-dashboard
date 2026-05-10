import { useAuth } from '../context/AuthContext';
import { useEnquiries } from '../context/EnquiryContext';
import { useNotifications } from '../context/NotificationContext';
import DashboardLayout from './DashboardLayout';
import ProfileCard from '../components/student/ProfileCard';
import EnquirySection from '../components/student/EnquirySection';
import './StudentDashboard.css';

export default function StudentDashboard() {
  const { user }           = useAuth();
  const { enquiries, addEnquiry } = useEnquiries();
  const { notifications }  = useNotifications();

  const myEnquiries = enquiries.filter(e => e.studentId === user.id);
  const unread      = notifications.filter(n => !n.read).length;

  const handleAdd = (subject, description) => {
    addEnquiry(user.id, user.name, user.rollNo, user.department, subject, description);
  };

  return (
    <DashboardLayout pageTitle="Student Dashboard">
      {/* Welcome banner */}
      <div className="welcome-banner anim-fade-up">
        <div className="welcome-text">
          <h2 className="welcome-title">Welcome back, {user.name.split(' ')[0]}! 👋</h2>
          <p className="welcome-sub">
            {unread > 0
              ? `You have ${unread} unread notification${unread > 1 ? 's' : ''}.`
              : 'You are all caught up!'}
          </p>
        </div>
        <div className="welcome-illustration">🎓</div>
      </div>

      {/* Quick stats */}
      <div className="quick-stats-row grid-4 stagger" style={{ marginBottom: 28 }}>
        {[
          { icon: '📋', label: 'Total Enquiries',  value: myEnquiries.length,                                      color: 'accent' },
          { icon: '✅', label: 'Resolved',          value: myEnquiries.filter(e => e.status === 'Resolved').length, color: 'success' },
          { icon: '⏳', label: 'Pending',           value: myEnquiries.filter(e => e.status === 'Pending').length,  color: 'warning' },
          { icon: '🔔', label: 'Notifications',     value: notifications.length,                                    color: 'info' },
        ].map(s => (
          <div key={s.label} className={`quick-stat-card card anim-fade-up qs-${s.color}`}>
            <div className="qs-icon">{s.icon}</div>
            <div className="qs-value">{s.value}</div>
            <div className="qs-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Main grid: Profile + Enquiries */}
      <div className="student-main-grid">
        <aside className="student-aside">
          <ProfileCard user={user} enquiries={myEnquiries} />

          {/* Recent notifications preview */}
          <div className="notif-preview card" style={{ marginTop: 20 }}>
            <div className="section-header" style={{ padding: '16px 16px 0' }}>
              <h3 className="section-title" style={{ fontSize: 15 }}>Recent Notifications</h3>
            </div>
            {notifications.slice(0, 3).map(n => (
              <div key={n.id} className={`notif-preview-item ${n.read ? '' : 'unread'}`}>
                <span className="notif-preview-dot" style={{
                  background: n.type === 'success' ? 'var(--success)' :
                               n.type === 'warning' ? 'var(--warning)' :
                               n.type === 'error'   ? 'var(--error)' : 'var(--info)'
                }} />
                <div>
                  <p className="notif-preview-title">{n.title}</p>
                  <p className="notif-preview-time">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>

        <div className="student-main">
          <EnquirySection enquiries={myEnquiries} onAdd={handleAdd} />
        </div>
      </div>
    </DashboardLayout>
  );
}
