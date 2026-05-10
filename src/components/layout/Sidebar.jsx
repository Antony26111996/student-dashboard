import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AvatarInitials from '../common/AvatarInitials';
import './Sidebar.css';

const studentMenu = [
  { path: '/student/dashboard', icon: '⊞', label: 'Dashboard' },
  { path: '/student/profile',   icon: '👤', label: 'My Profile' },
  { path: '/student/notifications', icon: '🔔', label: 'Notifications' },
  { path: '/student/enquiries', icon: '📋', label: 'Enquiry History' },
];

const facultyMenu = [
  { path: '/faculty/dashboard', icon: '⊞', label: 'Dashboard' },
  { path: '/faculty/enquiries', icon: '📋', label: 'Student Enquiries' },
  { path: '/faculty/profile',   icon: '👤', label: 'My Profile' },
];

export default function Sidebar({ desktopCollapsed, mobileOpen, onClose }) {
  const { user, logout } = useAuth();
  const menu = user?.role === 'faculty' ? facultyMenu : studentMenu;

  const sidebarClass = [
    'sidebar',
    desktopCollapsed ? 'sidebar--desktop-collapsed' : '',
    mobileOpen       ? 'sidebar--mobile-open'       : '',
  ].filter(Boolean).join(' ');

  return (
    <>
      {/* Mobile overlay backdrop */}
      <div
        className={`sidebar-overlay ${mobileOpen ? 'active' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className={sidebarClass} aria-label="Main navigation">
        {/* Logo */}
        <div className="sidebar-logo">
          <div className="logo-icon">🎓</div>
          <span className="sidebar-text logo-text">CampusHub</span>
        </div>

        {/* User mini-profile */}
        <div className="sidebar-user">
          <AvatarInitials name={user?.name || ''} size={38} fontSize={14} />
          <div className="sidebar-text sidebar-user-info">
            <span className="sidebar-user-name">{user?.name}</span>
            <span className="sidebar-user-role">
              {user?.role === 'faculty' ? 'Faculty' : 'Student'}
            </span>
          </div>
        </div>

        <div className="sidebar-divider" />

        {/* Navigation */}
        <nav className="sidebar-nav">
          <p className="sidebar-text sidebar-nav-label">MENU</p>
          {menu.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
              title={item.label}
            >
              <span className="sidebar-link-icon">{item.icon}</span>
              <span className="sidebar-text sidebar-link-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar-footer">
          <div className="sidebar-divider" />
          <button className="sidebar-logout" onClick={logout} title="Logout">
            <span>🚪</span>
            <span className="sidebar-text">Logout</span>
          </button>
          <p className="sidebar-text sidebar-version">CampusHub v1.0</p>
        </div>
      </aside>
    </>
  );
}
