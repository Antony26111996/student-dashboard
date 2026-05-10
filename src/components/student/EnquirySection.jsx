import { useState } from 'react';
import StatusBadge from '../common/StatusBadge';
import NewEnquiryModal from './NewEnquiryModal';
import './EnquirySection.css';

const FILTERS = ['All', 'Pending', 'In Review', 'Resolved'];

export default function EnquirySection({ enquiries, onAdd }) {
  const [filter, setFilter]   = useState('All');
  const [search, setSearch]   = useState('');
  const [expanded, setExpanded] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const filtered = enquiries.filter(e => {
    const matchStatus = filter === 'All' || e.status === filter;
    const matchSearch = e.subject.toLowerCase().includes(search.toLowerCase()) ||
                        e.description.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  return (
    <div className="enquiry-section">
      <div className="section-header">
        <div>
          <h2 className="section-title">Enquiry History</h2>
          <p className="section-subtitle">{enquiries.length} total enquiries</p>
        </div>
        <button className="btn-primary" onClick={() => setShowModal(true)}>
          + New Enquiry
        </button>
      </div>

      {/* Filters & Search */}
      <div className="enquiry-controls">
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
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="input-field search-input"
            placeholder="Search enquiries..."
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
          <p>Try adjusting your filters or raise a new enquiry.</p>
        </div>
      ) : (
        <div className="enquiry-list stagger">
          {filtered.map(e => (
            <div key={e.id} className="enquiry-card card anim-fade-up">
              <div
                className="enquiry-card-header"
                onClick={() => setExpanded(expanded === e.id ? null : e.id)}
              >
                <div className="enquiry-card-left">
                  <div className="enquiry-icon">📋</div>
                  <div>
                    <p className="enquiry-subject">{e.subject}</p>
                    <p className="enquiry-date">
                      Submitted: {new Date(e.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                </div>
                <div className="enquiry-card-right">
                  <StatusBadge status={e.status} />
                  <span className={`enquiry-chevron ${expanded === e.id ? 'open' : ''}`}>›</span>
                </div>
              </div>

              {expanded === e.id && (
                <div className="enquiry-details anim-fade-in">
                  <div className="enquiry-detail-block">
                    <p className="detail-label">Your Enquiry</p>
                    <p className="detail-text">{e.description}</p>
                  </div>
                  {e.response ? (
                    <div className="enquiry-detail-block response-block">
                      <p className="detail-label">Faculty Response</p>
                      <p className="detail-text">{e.response}</p>
                    </div>
                  ) : (
                    <div className="enquiry-detail-block pending-block">
                      <p className="detail-label">Status</p>
                      <p className="detail-text pending-text">
                        {e.status === 'Pending'
                          ? '⏳ Awaiting review by faculty staff.'
                          : '🔍 Under review. You will be notified once resolved.'}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <NewEnquiryModal onClose={() => setShowModal(false)} onSubmit={onAdd} />
      )}
    </div>
  );
}
