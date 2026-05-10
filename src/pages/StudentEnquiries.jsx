import { useAuth } from '../context/AuthContext';
import { useEnquiries } from '../context/EnquiryContext';
import DashboardLayout from './DashboardLayout';
import EnquirySection from '../components/student/EnquirySection';

export default function StudentEnquiries() {
  const { user }    = useAuth();
  const { enquiries, addEnquiry } = useEnquiries();
  const myEnquiries = enquiries.filter(e => e.studentId === user.id);

  const handleAdd = (subject, description) => {
    addEnquiry(user.id, user.name, user.rollNo, user.department, subject, description);
  };

  return (
    <DashboardLayout pageTitle="Enquiry History">
      <EnquirySection enquiries={myEnquiries} onAdd={handleAdd} />
    </DashboardLayout>
  );
}
