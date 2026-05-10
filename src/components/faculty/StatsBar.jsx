import { useState, useEffect } from 'react';
import './StatsBar.css';

function AnimatedCount({ target }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (target === 0) return;
    const duration = 1000;
    const steps = 30;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);

  return <span>{count}</span>;
}

export default function StatsBar({ enquiries }) {
  const stats = [
    { label: 'Total Enquiries', value: enquiries.length,                                          icon: '📋', color: 'accent' },
    { label: 'Pending',         value: enquiries.filter(e => e.status === 'Pending').length,      icon: '⏳', color: 'warning' },
    { label: 'In Review',       value: enquiries.filter(e => e.status === 'In Review').length,    icon: '🔍', color: 'info' },
    { label: 'Resolved',        value: enquiries.filter(e => e.status === 'Resolved').length,     icon: '✅', color: 'success' },
  ];

  return (
    <div className="stats-bar grid-4 stagger">
      {stats.map(s => (
        <div key={s.label} className={`stat-card card anim-fade-up stat-${s.color}`}>
          <div className="stat-card-icon">{s.icon}</div>
          <div className="stat-card-value">
            <AnimatedCount target={s.value} />
          </div>
          <div className="stat-card-label">{s.label}</div>
          <div className="stat-card-bar">
            <div
              className="stat-card-fill"
              style={{ width: enquiries.length ? `${(s.value / enquiries.length) * 100}%` : '0%' }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
