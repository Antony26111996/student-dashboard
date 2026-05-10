import { useState, useRef, useEffect } from 'react';
import { chatbotResponses, defaultReply } from '../../data/chatbotResponses';
import TypingIndicator from './TypingIndicator';
import './ChatPanel.css';

function getBotReply(input) {
  const lower = input.toLowerCase();
  for (const item of chatbotResponses) {
    if (item.triggers.some(t => lower.includes(t))) return item.reply;
  }
  return defaultReply;
}

function formatTime(date) {
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

export default function ChatPanel({ onClose }) {
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: "👋 Hi! I'm your Campus Assistant. Ask me about fees, exams, scholarships, hostel, or library.", time: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text) return;

    const userMsg = { id: Date.now(), from: 'user', text, time: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    await new Promise(r => setTimeout(r, 900));

    const reply = getBotReply(text);
    setTyping(false);
    setMessages(prev => [...prev, { id: Date.now() + 1, from: 'bot', text: reply, time: new Date() }]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const quickReplies = ['Fee structure', 'Exam schedule', 'Scholarship', 'Library hours'];

  return (
    <div className="chat-panel anim-slide-up">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="chat-bot-avatar">🤖</div>
          <div>
            <p className="chat-bot-name">Campus Assistant</p>
            <p className="chat-bot-status">
              <span className="chat-online-dot" />
              Online · Responds instantly
            </p>
          </div>
        </div>
        <button className="chat-close-btn" onClick={onClose} aria-label="Close chat">✕</button>
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {messages.map(msg => (
          <div key={msg.id} className={`chat-msg-row ${msg.from}`}>
            {msg.from === 'bot' && (
              <div className="chat-bot-icon-sm">🤖</div>
            )}
            <div className="chat-bubble-wrap">
              <div className={`chat-bubble ${msg.from}`}>
                {msg.text.split('\n').map((line, i) => (
                  <span key={i}>{line}{i < msg.text.split('\n').length - 1 && <br />}</span>
                ))}
              </div>
              <span className="chat-time">{formatTime(msg.time)}</span>
            </div>
          </div>
        ))}

        {typing && (
          <div className="chat-msg-row bot">
            <div className="chat-bot-icon-sm">🤖</div>
            <TypingIndicator />
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick replies */}
      <div className="quick-replies">
        {quickReplies.map(q => (
          <button
            key={q}
            className="quick-reply-btn"
            onClick={() => { setInput(q); }}
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="chat-input-row">
        <input
          className="chat-input"
          placeholder="Type your message..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={typing}
          autoFocus
        />
        <button
          className="chat-send-btn"
          onClick={sendMessage}
          disabled={!input.trim() || typing}
          aria-label="Send message"
        >
          ➤
        </button>
      </div>
    </div>
  );
}
