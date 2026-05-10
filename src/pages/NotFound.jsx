import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './NotFound.css';

export default function NotFound() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const goHome = () => {
    if (user) navigate(`/${user.role}/dashboard`);
    else navigate('/login');
  };

  return (
    <div className="not-found-page">
      <div className="not-found-card anim-scale-in">
        <div className="not-found-emoji">🔍</div>
        <h1 className="not-found-code">404</h1>
        <h2 className="not-found-title">Page Not Found</h2>
        <p className="not-found-msg">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <button className="btn-primary" onClick={goHome}>
          ← Go to {user ? 'Dashboard' : 'Login'}
        </button>
      </div>
    </div>
  );
}
