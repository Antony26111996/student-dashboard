import { useState } from 'react';
import ChatPanel from './ChatPanel';
import './ChatFAB.css';

export default function ChatFAB() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {open && <ChatPanel onClose={() => setOpen(false)} />}
      <button
        className={`chat-fab ${open ? 'open' : ''}`}
        onClick={() => setOpen(v => !v)}
        aria-label="Open Campus Assistant chatbot"
        title="Campus Assistant"
      >
        <span className="fab-icon">{open ? '✕' : '💬'}</span>
        {!open && <span className="fab-label">Ask Assistant</span>}
      </button>
    </>
  );
}
