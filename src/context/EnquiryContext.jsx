import { createContext, useContext, useState } from 'react';
import { enquiriesData } from '../data/enquiries';

const EnquiryContext = createContext(null);

export function EnquiryProvider({ children }) {
  const [enquiries, setEnquiries] = useState(enquiriesData);

  const addEnquiry = (studentId, studentName, rollNo, department, subject, description) => {
    const newEnquiry = {
      id: Date.now(),
      studentId,
      studentName,
      rollNo,
      department,
      subject,
      description,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
      response: null,
    };
    setEnquiries(prev => [newEnquiry, ...prev]);
    return newEnquiry;
  };

  const respondToEnquiry = (id, response) => {
    setEnquiries(prev =>
      prev.map(e => e.id === id ? { ...e, response, status: 'Resolved' } : e)
    );
  };

  const updateStatus = (id, status) => {
    setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status } : e));
  };

  return (
    <EnquiryContext.Provider value={{ enquiries, addEnquiry, respondToEnquiry, updateStatus }}>
      {children}
    </EnquiryContext.Provider>
  );
}

export const useEnquiries = () => {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error('useEnquiries must be used within EnquiryProvider');
  return ctx;
};
