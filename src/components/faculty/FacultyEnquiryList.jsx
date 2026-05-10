import { useState } from 'react';
import StatusBadge from '../common/StatusBadge';
import AvatarInitials from '../common/AvatarInitials';
import { useToast } from '../../context/ToastContext';
import './FacultyEnquiryList.css';

const FILTERS = ['All', 'Pending', 'In Review', 'Resolved'];

export default function FacultyEnquiryList({ enquiries, onRespond }) {
  const [filter, setFilter]     = useState('All');
  const [search, setSearch]     = useState('');
  const [expanded, setExpanded] = useState(null);
  const [response, setResponse] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const filtered = enquiries.filter(e => {
    const matchStatus = filter === 'All' || e.status === filter;
    const matchSearch =
      e.studentName.toLowerCase().includes(search.toLowerCase()) ||
      e.subject.toLowerCase().includes(search.toLowerCase()) ||
      e.rollNo.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const handleRespond = async (id, studentName) => {
    if (!response.trim()) return;
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 600));
    onRespond(id, response.trim());
    showToast(`Response sent to ${studentName} — enquiry resolved.`, 'success');
    setResponse('');
    setExpanded(null);
    setSubmitting(false);
  };

  const handleMarkInReview = (id, studentName) => {
    onRespond(id, null);
    showToast(`${studentName}'s enquiry marked as In Review.`, 'info');
    setExpanded(null);
  };

  return (
    <div className="faculty-enquiry-list">
      {/* Controls */}
      <div className="fac-controls">
        <div className="filter-tabs">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f}
              <span className="filter-count">
                {f === 'All' ? enquiries.length : enquiries.filter(e => e.status === f).length}
              </span>
            </button>
          ))}
        </div>
        <div className="fac-search-wrap">
          <span className="fac-search-icon">🔍</span>
          <input
            className="input-field fac-search-input"
            placeholder="Search by name, roll no, or subject..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="empty-state card">
          <span style={{ fontSize: 40 }}>📭</span>
          <h3>No enquiries found</h3>
          <p>Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="fac-list stagger">
          {/* Header (desktop only) */}
          <div className="fac-list-header">
            <span className="fac-col-student">Student</span>
            <span className="fac-col-subject">Subject</span>
            <span className="fac-col-date">Date</span>
            <span className="fac-col-status">Status</span>
            <span className="fac-col-action" />
          </div>

          {filtered.map(e => (
            <div key={e.id} className="fac-enquiry-item card anim-fade-up">
              {/* Row */}
              <div
                className="fac-enquiry-row"
                onClick={() => setExpanded(expanded === e.id ? null : e.id)}
                role="button"
                tabIndex={0}
                onKeyDown={ev => ev.key === 'Enter' && setExpanded(expanded === e.id ? null : e.id)}
              >
                <div className="fac-col-student fac-student-cell">
                  <AvatarInitials name={e.studentName} size={34} fontSize={12} />
                  <div>
                    <p className="fac-student-name">{e.studentName}</p>
                    <p className="fac-roll">{e.rollNo}</p>
                  </div>
                </div>

                <div className="fac-col-subject fac-subject-cell">
                  <p className="fac-subject">{e.subject}</p>
                  <p className="fac-dept">{e.department}</p>
                </div>

                <div className="fac-col-date">
                  <p className="fac-date">
                    {new Date(e.date).toLocaleDateString('en-US', {
                      month: 'short', day: 'numeric', year: 'numeric',
                    })}
                  </p>
                </div>

                <div className="fac-col-status">
                  <StatusBadge status={e.status} />
                </div>

                <div className="fac-col-action">
                  <span className={`fac-chevron ${expanded === e.id ? 'open' : ''}`}>›</span>
                </div>
              </div>

              {/* Expanded details */}
              {expanded === e.id && (
                <div className="fac-expanded anim-fade-in">
                  <div className="fac-expand-grid">
                    <div className="fac-expand-block enquiry-detail-block">
                      <p className="detail-label">📋 Enquiry Details</p>
                      <p className="detail-text">{e.description}</p>
                    </div>

                    {e.response ? (
                      <div className="fac-expand-block resolved-block">
                        <p className="detail-label">✅ Your Response</p>
                        <p className="detail-text">{e.response}</p>
                        <p className="resolved-note">This enquiry has been resolved.</p>
                      </div>
                    ) : (
                      <div className="fac-expand-block respond-block">
                        <p className="detail-label">💬 Respond to Enquiry</p>
                        <textarea
                          className="input-field respond-textarea"
                          placeholder="Type your response here..."
                          value={response}
                          onChange={ev => setResponse(ev.target.value)}
                          rows={3}
                          onClick={ev => ev.stopPropagation()}
                        />
                        <div className="respond-actions">
                          <button
                            className="btn-secondary"
                            onClick={() => handleMarkInReview(e.id, e.studentName)}
                          >
                            🔍 Mark In Review
                          </button>
                          <button
                            className="btn-primary"
                            disabled={submitting || !response.trim()}
                            onClick={() => handleRespond(e.id, e.studentName)}
                          >
                            {submitting ? '⏳ Submitting...' : '✅ Submit Response'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
