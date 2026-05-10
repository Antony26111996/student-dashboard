import { useAuth } from '../context/AuthContext';
import { useEnquiries } from '../context/EnquiryContext';
import DashboardLayout from './DashboardLayout';
import StatsBar from '../components/faculty/StatsBar';
import FacultyEnquiryList from '../components/faculty/FacultyEnquiryList';
import AvatarInitials from '../components/common/AvatarInitials';
import './FacultyDashboard.css';

export default function FacultyDashboard() {
  const { user } = useAuth();
  const { enquiries, respondToEnquiry, updateStatus } = useEnquiries();

  const handleRespond = (id, response) => {
    if (response) {
      respondToEnquiry(id, response);
    } else {
      updateStatus(id, 'In Review');
    }
  };

  return (
    <DashboardLayout pageTitle="Faculty Dashboard">
      {/* Faculty profile banner */}
      <div className="faculty-banner anim-fade-up">
        <div className="faculty-banner-left">
          <AvatarInitials name={user.name} size={60} fontSize={22} />
          <div>
            <h2 className="faculty-banner-name">{user.name}</h2>
            <p className="faculty-banner-info">
              {user.designation} · {user.department}
            </p>
            <p className="faculty-banner-id">Employee ID: {user.employeeId}</p>
          </div>
        </div>
        <div className="faculty-banner-right">
          <div className="faculty-quick-info">
            <span className="fqi-label">📧 Email</span>
            <span className="fqi-value">{user.email}</span>
          </div>
          <div className="faculty-quick-info">
            <span className="fqi-label">📅 Joined</span>
            <span className="fqi-value">{user.joinDate}</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <StatsBar enquiries={enquiries} />

      {/* Enquiry list */}
      <div className="card" style={{ padding: '20px' }}>
        <div className="section-header" style={{ marginBottom: 20 }}>
          <div>
            <h2 className="section-title">Student Enquiries</h2>
            <p className="section-subtitle">Review and respond to student submissions</p>
          </div>
        </div>
        <FacultyEnquiryList enquiries={enquiries} onRespond={handleRespond} />
      </div>
    </DashboardLayout>
  );
}
