import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { useToast } from '../../context/ToastContext';
import ThemeToggle from '../common/ThemeToggle';
import AvatarInitials from '../common/AvatarInitials';
import NotificationPanel from '../student/NotificationPanel';
import './Topbar.css';

export default function Topbar({ onMenuToggle, pageTitle, sidebarCollapsed }) {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const { showToast } = useToast();
  const [showNotif, setShowNotif] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    showToast('You have been signed out.', 'info');
    setTimeout(logout, 500);
  };

  return (
    <header className={`topbar ${sidebarCollapsed ? 'topbar--collapsed' : ''}`}>
      <div className="topbar-left">
        <button
          className="menu-btn"
          onClick={onMenuToggle}
          aria-label="Toggle sidebar"
          title="Toggle sidebar"
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>

        <div className="topbar-title-group">
          <h1 className="topbar-title">{pageTitle}</h1>
          <p className="topbar-date">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
            })}
          </p>
        </div>
      </div>

      <div className="topbar-right">
        <ThemeToggle />

        {/* Notification bell — students only */}
        {user?.role === 'student' && (
          <div className="notif-wrap">
            <button
              className={`icon-btn notif-btn ${showNotif ? 'active' : ''}`}
              onClick={() => { setShowNotif(v => !v); setShowUserMenu(false); }}
              aria-label={`Notifications${unreadCount > 0 ? ` (${unreadCount} unread)` : ''}`}
              title="Notifications"
            >
              <span className="notif-bell-icon">🔔</span>
              {unreadCount > 0 && (
                <span className="notif-badge" aria-hidden="true">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {showNotif && (
              <NotificationPanel onClose={() => setShowNotif(false)} />
            )}
          </div>
        )}

        {/* User menu */}
        <div className="user-menu-wrap">
          <button
            className={`user-btn ${showUserMenu ? 'active' : ''}`}
            onClick={() => { setShowUserMenu(v => !v); setShowNotif(false); }}
            aria-label="User menu"
          >
            <AvatarInitials name={user?.name || ''} size={32} fontSize={12} />
            <span className="user-name">{user?.name?.split(' ')[0]}</span>
            <span className={`chevron ${showUserMenu ? 'open' : ''}`}>▾</span>
          </button>

          {showUserMenu && (
            <div className="user-dropdown anim-scale-in">
              <div className="user-dropdown-header">
                <AvatarInitials name={user?.name || ''} size={44} fontSize={16} />
                <div>
                  <p className="dropdown-name">{user?.name}</p>
                  <p className="dropdown-email">{user?.email}</p>
                  <span className="dropdown-role-badge">
                    {user?.role === 'faculty' ? '👨‍🏫 Faculty' : '🎓 Student'}
                  </span>
                </div>
              </div>
              <div className="dropdown-divider" />
              <button className="dropdown-item logout-item" onClick={handleLogout}>
                🚪 Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Click-away backdrop */}
      {(showNotif || showUserMenu) && (
        <div
          className="topbar-backdrop"
          onClick={() => { setShowNotif(false); setShowUserMenu(false); }}
        />
      )}
    </header>
  );
}
