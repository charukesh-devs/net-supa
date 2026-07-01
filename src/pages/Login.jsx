import React, { useState } from 'react';
import { useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loading, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      return;
    }

    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Unable to sign in. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-wrap">
      <div className="login-side">
        <div className="login-side-content">
          <div className="id-chip">● SYSTEM ACCESS</div>
          <h1 style={{ fontSize: '2.1rem', fontWeight: 800, lineHeight: 1.15 }}>
            User Information
            <br />
            Management System
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.75)', marginTop: '1rem', lineHeight: 1.6 }}>
            Capture, review, and maintain user records in one place — built for
            teams that need a fast, reliable directory.
          </p>
          <div className="demo-creds">
            Sign in with an account created in your
            <br />
            Supabase project's Authentication tab.
          </div>
        </div>
      </div>

      <div className="login-form-wrap">
        <div className="login-card">
          <h2 className="font-display" style={{ fontWeight: 700, marginBottom: '0.25rem' }}>
            Welcome back
          </h2>
          <p style={{ color: 'var(--ink-soft)', marginBottom: '1.75rem' }}>
            Sign in to continue to your dashboard.
          </p>

          {error && <div className="alert-soft-danger mb-3">{error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="username"
                autoFocus
              />
            </div>

            <div className="mb-4">
              <label className="form-label" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className="btn btn-accent w-100" disabled={submitting}>
              {submitting ? 'Signing in…' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
