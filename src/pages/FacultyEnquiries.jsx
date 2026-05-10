import { useEnquiries } from '../context/EnquiryContext';
import DashboardLayout from './DashboardLayout';
import StatsBar from '../components/faculty/StatsBar';
import FacultyEnquiryList from '../components/faculty/FacultyEnquiryList';

export default function FacultyEnquiries() {
  const { enquiries, respondToEnquiry, updateStatus } = useEnquiries();

  const handleRespond = (id, response) => {
    if (response) {
      respondToEnquiry(id, response);
    } else {
      updateStatus(id, 'In Review');
    }
  };

  return (
    <DashboardLayout pageTitle="Student Enquiries">
      <StatsBar enquiries={enquiries} />
      <div className="card" style={{ padding: '20px' }}>
        <div className="section-header" style={{ marginBottom: 20 }}>
          <div>
            <h2 className="section-title">All Enquiries</h2>
            <p className="section-subtitle">Review and respond to student submissions</p>
          </div>
        </div>
        <FacultyEnquiryList enquiries={enquiries} onRespond={handleRespond} />
      </div>
    </DashboardLayout>
  );
}
