import { useNotifications } from '../context/NotificationContext';
import DashboardLayout from './DashboardLayout';
import './StudentNotifications.css';

const typeIcon  = { warning: '⚠️', info: 'ℹ️', success: '✅', error: '❌' };
const typeLabel = { warning: 'Warning', info: 'Information', success: 'Success', error: 'Error' };

export default function StudentNotifications() {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  return (
    <DashboardLayout pageTitle="Notifications">
      <div className="notifs-page">
        <div className="section-header">
          <div>
            <h2 className="section-title">All Notifications</h2>
            <p className="section-subtitle">
              {unreadCount > 0 ? `${unreadCount} unread` : 'All caught up!'}
            </p>
          </div>
          {unreadCount > 0 && (
            <button className="btn-secondary" onClick={markAllAsRead}>
              ✓ Mark all as read
            </button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="empty-state card">
            <span style={{ fontSize: 48 }}>🔔</span>
            <h3>No notifications yet</h3>
            <p>You'll see your campus updates here.</p>
          </div>
        ) : (
          <div className="notifs-list stagger">
            {notifications.map(n => (
              <div
                key={n.id}
                className={`notif-full-item card anim-fade-up ${n.read ? 'read' : 'unread'}`}
                onClick={() => markAsRead(n.id)}
              >
                <div className={`notif-full-icon type-${n.type}`}>
                  {typeIcon[n.type] || 'ℹ️'}
                </div>
                <div className="notif-full-body">
                  <div className="notif-full-header">
                    <div>
                      <p className="notif-full-title">{n.title}</p>
                      <span className={`notif-type-badge badge-${n.type}`}>{typeLabel[n.type]}</span>
                    </div>
                    <p className="notif-full-time">{n.time}</p>
                  </div>
                  <p className="notif-full-msg">{n.message}</p>
                </div>
                {!n.read && <div className="notif-full-dot" />}
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
