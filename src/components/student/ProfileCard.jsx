import AvatarInitials from '../common/AvatarInitials';
import './ProfileCard.css';

export default function ProfileCard({ user, enquiries }) {
  const total    = enquiries.length;
  const resolved = enquiries.filter(e => e.status === 'Resolved').length;
  const pending  = enquiries.filter(e => e.status === 'Pending').length;
  const inReview = enquiries.filter(e => e.status === 'In Review').length;

  return (
    <div className="profile-card card anim-fade-left">
      {/* Cover banner */}
      <div className="profile-banner">
        <div className="profile-banner-pattern" />
      </div>

      <div className="profile-body">
        <div className="profile-avatar-wrap">
          <AvatarInitials name={user.name} size={80} fontSize={28} />
          <div className="profile-online-dot" />
        </div>

        <h2 className="profile-name">{user.name}</h2>
        <p className="profile-dept">{user.department} · {user.year}</p>

        <div className="profile-tags">
          <span className="profile-tag">{user.rollNo}</span>
          <span className="profile-tag accent">{user.year}</span>
        </div>

        <div className="profile-info-grid">
          <div className="profile-info-item">
            <span className="profile-info-label">📧 Email</span>
            <span className="profile-info-value">{user.email}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">📱 Phone</span>
            <span className="profile-info-value">{user.phone}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">🎓 GPA</span>
            <span className="profile-info-value">{user.gpa}</span>
          </div>
          <div className="profile-info-item">
            <span className="profile-info-label">📅 Joined</span>
            <span className="profile-info-value">{user.joinDate}</span>
          </div>
        </div>

        <div className="profile-stats">
          <div className="profile-stat">
            <span className="stat-number">{total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-divider" />
          <div className="profile-stat">
            <span className="stat-number success">{resolved}</span>
            <span className="stat-label">Resolved</span>
          </div>
          <div className="stat-divider" />
          <div className="profile-stat">
            <span className="stat-number warning">{pending}</span>
            <span className="stat-label">Pending</span>
          </div>
          <div className="stat-divider" />
          <div className="profile-stat">
            <span className="stat-number info">{inReview}</span>
            <span className="stat-label">In Review</span>
          </div>
        </div>
      </div>
    </div>
  );
}
