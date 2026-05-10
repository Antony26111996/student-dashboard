import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import ThemeToggle from '../components/common/ThemeToggle';
import './LoginPage.css';

const ROLES = ['student', 'faculty'];

export default function LoginPage() {
  const [role, setRole]         = useState('student');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd]   = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [shakeKey, setShakeKey] = useState(0);

  const { login }    = useAuth();
  const { showToast } = useToast();
  const navigate     = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      setShakeKey(k => k + 1);
      return;
    }
    setLoading(true);
    setError('');
    const result = await login(email, password, role);
    if (result.success) {
      showToast(`Welcome back, ${result.user.name.split(' ')[0]}! 👋`, 'success');
      navigate(`/${result.user.role}/dashboard`, { replace: true });
    } else {
      setError(result.error);
      setShakeKey(k => k + 1);
      setLoading(false);
    }
  };

  const fillDemo = (demoRole) => {
    setRole(demoRole);
    setEmail(demoRole === 'student' ? 'alex@student.edu' : 'david@faculty.edu');
    setPassword(demoRole === 'student' ? 'student123' : 'faculty123');
    setError('');
  };

  return (
    <div className="login-page">
      <div className="login-blob blob-1" />
      <div className="login-blob blob-2" />
      <div className="login-blob blob-3" />

      <div className="login-theme-toggle">
        <ThemeToggle />
      </div>

      <div className="login-card anim-fade-up">
        <div className="login-logo">
          <span className="login-logo-icon">🎓</span>
          <h1 className="login-logo-text">CampusHub</h1>
        </div>
        <p className="login-tagline">Your campus, connected.</p>

        {/* Role tabs */}
        <div className="role-tabs">
          {ROLES.map(r => (
            <button
              key={r}
              className={`role-tab ${role === r ? 'active' : ''}`}
              onClick={() => { setRole(r); setError(''); }}
              type="button"
            >
              <span>{r === 'student' ? '🎓' : '👨‍🏫'}</span>
              <span>{r === 'student' ? 'Student' : 'Faculty'}</span>
            </button>
          ))}
        </div>

        {/* Form */}
        <form
          key={shakeKey}
          className={`login-form ${error ? 'anim-shake' : ''}`}
          onSubmit={handleSubmit}
          noValidate
        >
          {error && (
            <div className="login-error" role="alert">⚠️ {error}</div>
          )}

          <div className="form-group">
            <label className="form-label" htmlFor="email">Email Address</label>
            <div className="input-icon-wrap">
              <span className="input-icon">✉️</span>
              <input
                id="email"
                type="email"
                className="input-field login-input"
                placeholder={role === 'student' ? 'alex@student.edu' : 'david@faculty.edu'}
                value={email}
                onChange={e => { setEmail(e.target.value); setError(''); }}
                autoComplete="email"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">Password</label>
            <div className="input-icon-wrap">
              <span className="input-icon">🔒</span>
              <input
                id="password"
                type={showPwd ? 'text' : 'password'}
                className="input-field login-input"
                placeholder="Enter your password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError(''); }}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="pwd-toggle"
                onClick={() => setShowPwd(v => !v)}
                aria-label={showPwd ? 'Hide password' : 'Show password'}
              >
                {showPwd ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          <button type="submit" className="btn-primary login-btn" disabled={loading}>
            {loading ? (
              <><span className="login-spinner" /> Signing in...</>
            ) : (
              `Sign In as ${role === 'student' ? 'Student' : 'Faculty'}`
            )}
          </button>
        </form>

        {/* Demo credentials */}
        <div className="demo-section">
          <p className="demo-label">✨ Demo Credentials</p>
          <div className="demo-btns">
            <button className="demo-btn" onClick={() => fillDemo('student')} type="button">
              🎓 Student Demo
            </button>
            <button className="demo-btn" onClick={() => fillDemo('faculty')} type="button">
              👨‍🏫 Faculty Demo
            </button>
          </div>
          <div className="demo-creds">
            <div className="demo-cred-item">
              <span className="demo-cred-label">Student:</span>
              <code>alex@student.edu</code> / <code>student123</code>
            </div>
            <div className="demo-cred-item">
              <span className="demo-cred-label">Faculty:</span>
              <code>david@faculty.edu</code> / <code>faculty123</code>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
