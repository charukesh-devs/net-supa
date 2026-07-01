import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
    navigate('/login', { replace: true });
  };

  const linkClass = ({ isActive }) => `topnav-link${isActive ? ' active' : ''}`;
  const displayName = user?.user_metadata?.full_name || user?.email || '';

  return (
    <header className="topnav">
      <NavLink to="/dashboard" className="brand">
        <span className="brand-mark" />
        User Info Manager
      </NavLink>

      <nav className="topnav-links">
        <NavLink to="/dashboard" className={linkClass}>
          Dashboard
        </NavLink>
        <NavLink to="/submissions" className={linkClass}>
          Records
        </NavLink>
        <NavLink to="/submissions/new" className={linkClass}>
          Add User
        </NavLink>
      </nav>

      <div className="d-flex align-items-center gap-3">
        {displayName && (
          <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.85rem' }}>
            {displayName}
          </span>
        )}
        <button className="btn-logout" onClick={handleLogout} disabled={loggingOut}>
          {loggingOut ? 'Signing out…' : 'Logout'}
        </button>
      </div>
    </header>
  );
}
