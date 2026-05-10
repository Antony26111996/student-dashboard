import { useAuth } from '../context/AuthContext';
import { useEnquiries } from '../context/EnquiryContext';
import DashboardLayout from './DashboardLayout';
import ProfileCard from '../components/student/ProfileCard';

export default function StudentProfile() {
  const { user }    = useAuth();
  const { enquiries } = useEnquiries();
  const myEnquiries = enquiries.filter(e => e.studentId === user.id);

  return (
    <DashboardLayout pageTitle="My Profile">
      <div style={{ maxWidth: 420, margin: '0 auto' }}>
        <ProfileCard user={user} enquiries={myEnquiries} />
      </div>
    </DashboardLayout>
  );
}
