import { useState } from 'react';
import { useToast } from '../../context/ToastContext';
import './NewEnquiryModal.css';

export default function NewEnquiryModal({ onClose, onSubmit }) {
  const [subject, setSubject]       = useState('');
  const [description, setDesc]      = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError]           = useState('');
  const { showToast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!subject.trim() || !description.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 600));
    onSubmit(subject.trim(), description.trim());
    showToast('Enquiry submitted successfully! Faculty will respond soon.', 'success');
    setSubmitting(false);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box anim-scale-in" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 className="modal-title">New Enquiry</h2>
            <p className="modal-subtitle">Submit your enquiry to the faculty</p>
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && <p className="modal-error anim-shake">{error}</p>}

          <div className="form-group">
            <label className="form-label">Subject *</label>
            <input
              className="input-field"
              placeholder="e.g., Fee Structure Query"
              value={subject}
              onChange={e => { setSubject(e.target.value); setError(''); }}
              maxLength={120}
              autoFocus
            />
            <span className="char-count">{subject.length}/120</span>
          </div>

          <div className="form-group" style={{ marginTop: 8 }}>
            <label className="form-label">Description *</label>
            <textarea
              className="input-field modal-textarea"
              placeholder="Describe your enquiry in detail..."
              value={description}
              onChange={e => { setDesc(e.target.value); setError(''); }}
              rows={5}
              maxLength={500}
            />
            <span className="char-count">{description.length}/500</span>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? '⏳ Submitting...' : '📤 Submit Enquiry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
