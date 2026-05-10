import './StatusBadge.css';

const statusConfig = {
  Pending:   { className: 'badge-warning', label: 'Pending' },
  'In Review': { className: 'badge-info',  label: 'In Review' },
  Resolved:  { className: 'badge-success', label: 'Resolved' },
  Active:    { className: 'badge-success', label: 'Active' },
  Closed:    { className: 'badge-error',   label: 'Closed' },
};

export default function StatusBadge({ status }) {
  const config = statusConfig[status] || { className: 'badge-default', label: status };
  return (
    <span className={`status-badge ${config.className}`}>
      <span className="badge-dot" />
      {config.label}
    </span>
  );
}
