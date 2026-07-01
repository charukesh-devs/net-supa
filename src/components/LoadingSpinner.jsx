import React from 'react';

export default function LoadingSpinner({ label = 'Loading…' }) {
  return (
    <div className="spinner-wrap">
      <div className="text-center">
        <div className="spinner-border" role="status" style={{ color: 'var(--accent)' }}>
          <span className="visually-hidden">{label}</span>
        </div>
        <div className="mt-2" style={{ color: 'var(--ink-soft)', fontSize: '0.85rem' }}>
          {label}
        </div>
      </div>
    </div>
  );
}
