import { useEffect, useState } from 'react';
import './Toast.css';

const config = {
  success: { icon: '✅', label: 'Success' },
  error:   { icon: '❌', label: 'Error' },
  info:    { icon: 'ℹ️',  label: 'Info' },
  warning: { icon: '⚠️', label: 'Warning' },
};

export default function Toast({ toast, onRemove }) {
  const [exiting, setExiting] = useState(false);
  const { icon, label } = config[toast.type] || config.info;

  const handleClose = () => {
    setExiting(true);
    setTimeout(() => onRemove(toast.id), 300);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => onRemove(toast.id), 300);
    }, 3200);
    return () => clearTimeout(timer);
  }, [toast.id, onRemove]);

  return (
    <div className={`toast-item toast-${toast.type} ${exiting ? 'toast-exit' : 'toast-enter'}`} role="alert">
      <span className="toast-icon">{icon}</span>
      <div className="toast-body">
        <span className="toast-label">{label}</span>
        <span className="toast-msg">{toast.message}</span>
      </div>
      <button className="toast-close" onClick={handleClose} aria-label="Dismiss">✕</button>
      <div className="toast-progress" />
    </div>
  );
}
