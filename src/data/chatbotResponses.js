export const chatbotResponses = [
  { triggers: ["hello", "hi", "hey", "good morning", "good afternoon"], reply: "Hi there! 👋 I'm your Campus Assistant. How can I help you today? You can ask me about fees, exams, scholarships, hostel, or library." },
  { triggers: ["bye", "goodbye", "see you", "thanks", "thank you"], reply: "You're welcome! Have a great day! Feel free to come back if you have more questions. 😊" },
  { triggers: ["fee", "fees", "payment", "tuition", "semester fee", "fee structure"], reply: "For fee-related queries, you can raise an enquiry through the dashboard. The Finance office is open Monday–Friday, 9 AM–5 PM. You can also check your fee breakdown in the Student Portal under 'Payments'." },
  { triggers: ["exam", "schedule", "timetable", "mid-term", "finals", "test"], reply: "📅 The exam schedule has been published on the notice board and sent to your registered email. Mid-term exams are from May 20–28, 2026. Final exams will be announced in June." },
  { triggers: ["scholarship", "merit", "award", "financial aid"], reply: "🎓 Merit scholarships are awarded based on GPA (3.5+). Applications open at the start of each semester and close within the first two weeks. Visit the Student Services office or raise an enquiry for more details." },
  { triggers: ["hostel", "room", "accommodation", "dormitory", "block"], reply: "🏠 For hostel-related queries, contact the warden's office directly. You can also raise an enquiry here and the administration will respond within 2 working days." },
  { triggers: ["library", "book", "borrow", "return", "library hours"], reply: "📚 The library is open Monday–Saturday, 8 AM–8 PM. You can borrow up to 5 books for 2 weeks. Renewals can be done online through the library portal." },
  { triggers: ["course", "registration", "enroll", "elective", "subject"], reply: "📖 Course registration for the next semester is open till May 15, 2026. Log in to the Academic Portal to select your electives. Contact the Academic Office if you face any issues." },
  { triggers: ["grade", "marks", "result", "gpa", "score"], reply: "📊 Results are published within 2 weeks of the exam. For grade corrections, raise an enquiry with your exam details and a faculty member will review it within 5 working days." },
  { triggers: ["help", "support", "contact", "office", "admin"], reply: "🆘 For general support, you can:\n• Raise an enquiry on this dashboard\n• Visit the Student Services Office (Block A, Room 101)\n• Email: support@campus.edu\n• Phone: +1 (555) 100-0000" },
];

export const defaultReply = "I'm not sure I understood that. Try asking me about:\n• 💰 Fees & Payments\n• 📅 Exam Schedule\n• 🎓 Scholarships\n• 🏠 Hostel\n• 📚 Library\n• 📖 Course Registration";
