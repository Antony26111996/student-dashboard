import { useNotifications } from '../../context/NotificationContext';
import { useToast } from '../../context/ToastContext';
import './NotificationPanel.css';

const typeIcon = { warning: '⚠️', info: 'ℹ️', success: '✅', error: '❌' };

export default function NotificationPanel({ onClose }) {
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const { showToast } = useToast();

  const handleMarkAll = () => {
    markAllAsRead();
    showToast('All notifications marked as read.', 'success');
  };

  const handleMarkOne = (n) => {
    if (!n.read) {
      markAsRead(n.id);
      showToast(`"${n.title}" marked as read.`, 'info');
    }
  };

  return (
    <div className="notif-panel" role="dialog" aria-label="Notifications">
      <div className="notif-panel-header">
        <div>
          <h3 className="notif-panel-title">Notifications</h3>
          {unreadCount > 0 && (
            <span className="notif-unread-count">{unreadCount} unread</span>
          )}
        </div>
        {unreadCount > 0 && (
          <button className="mark-all-btn" onClick={handleMarkAll}>
            ✓ Mark all read
          </button>
        )}
      </div>

      <div className="notif-list">
        {notifications.length === 0 ? (
          <div className="notif-empty">
            <span style={{ fontSize: 36 }}>🔔</span>
            <p>No notifications yet</p>
          </div>
        ) : (
          notifications.map(n => (
            <div
              key={n.id}
              className={`notif-item ${n.read ? 'read' : 'unread'}`}
              onClick={() => handleMarkOne(n)}
              tabIndex={0}
              role="button"
              onKeyDown={e => e.key === 'Enter' && handleMarkOne(n)}
            >
              <div className={`notif-icon-wrap type-${n.type}`}>
                {typeIcon[n.type] || 'ℹ️'}
              </div>
              <div className="notif-body">
                <p className="notif-item-title">{n.title}</p>
                <p className="notif-item-msg">{n.message}</p>
                <p className="notif-item-time">{n.time}</p>
              </div>
              {!n.read && <div className="notif-dot" aria-label="Unread" />}
            </div>
          ))
        )}
      </div>

      <div className="notif-panel-footer">
        <button className="notif-view-all-btn" onClick={onClose}>
          View all notifications →
        </button>
      </div>
    </div>
  );
}
