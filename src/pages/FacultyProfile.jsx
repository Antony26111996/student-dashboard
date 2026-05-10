import { useAuth } from '../context/AuthContext';
import { useEnquiries } from '../context/EnquiryContext';
import DashboardLayout from './DashboardLayout';
import AvatarInitials from '../components/common/AvatarInitials';
import './FacultyProfile.css';

export default function FacultyProfile() {
  const { user }    = useAuth();
  const { enquiries } = useEnquiries();

  const resolved = enquiries.filter(e => e.status === 'Resolved').length;
  const pending  = enquiries.filter(e => e.status === 'Pending').length;

  return (
    <DashboardLayout pageTitle="My Profile">
      <div style={{ maxWidth: 500, margin: '0 auto' }}>
        <div className="faculty-profile-card card anim-fade-up">
          <div className="fp-banner" />
          <div className="fp-body">
            <div className="fp-avatar-wrap">
              <AvatarInitials name={user.name} size={82} fontSize={28} />
            </div>
            <h2 className="fp-name">{user.name}</h2>
            <p className="fp-designation">{user.designation}</p>
            <span className="fp-dept-tag">{user.department}</span>

            <div className="fp-info-grid">
              {[
                { icon: '🪪', label: 'Employee ID', value: user.employeeId },
                { icon: '📧', label: 'Email',       value: user.email },
                { icon: '📱', label: 'Phone',       value: user.phone },
                { icon: '📅', label: 'Joined',      value: user.joinDate },
              ].map(item => (
                <div key={item.label} className="fp-info-item">
                  <span className="fp-info-label">{item.icon} {item.label}</span>
                  <span className="fp-info-value">{item.value}</span>
                </div>
              ))}
            </div>

            <div className="fp-stats">
              <div className="fp-stat">
                <span className="fp-stat-num">{enquiries.length}</span>
                <span className="fp-stat-label">Total Managed</span>
              </div>
              <div className="fp-stat-divider" />
              <div className="fp-stat">
                <span className="fp-stat-num success">{resolved}</span>
                <span className="fp-stat-label">Resolved</span>
              </div>
              <div className="fp-stat-divider" />
              <div className="fp-stat">
                <span className="fp-stat-num warning">{pending}</span>
                <span className="fp-stat-label">Pending</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
