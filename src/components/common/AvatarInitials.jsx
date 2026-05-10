import './AvatarInitials.css';

const colors = [
  ['#4f46e5', '#818cf8'],
  ['#0891b2', '#67e8f9'],
  ['#059669', '#6ee7b7'],
  ['#d97706', '#fcd34d'],
  ['#dc2626', '#fca5a5'],
  ['#7c3aed', '#c4b5fd'],
];

function getColor(name) {
  const idx = name.charCodeAt(0) % colors.length;
  return colors[idx];
}

function getInitials(name) {
  return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
}

export default function AvatarInitials({ name = '', size = 44, fontSize = 16 }) {
  const [from, to] = getColor(name);
  const initials = getInitials(name);

  return (
    <div
      className="avatar-initials"
      style={{
        width: size,
        height: size,
        fontSize,
        background: `linear-gradient(135deg, ${from}, ${to})`,
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        fontWeight: 700,
        flexShrink: 0,
        userSelect: 'none',
        letterSpacing: '0.5px',
      }}
      aria-label={name}
    >
      {initials}
    </div>
  );
}
