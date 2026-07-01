import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import { deleteSubmission, getSubmissions } from '../services/submissions';

export default function ViewRecords() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [confirmId, setConfirmId] = useState(null);
  const [flash, setFlash] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  const loadRecords = () => {
    setLoading(true);
    getSubmissions()
      .then(setRecords)
      .catch(() => setError('Could not load records. Please try again.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadRecords();
  }, []);

  useEffect(() => {
    if (location.state?.flash) {
      setFlash(location.state.flash);
      navigate(location.pathname, { replace: true, state: {} });
      const t = setTimeout(() => setFlash(''), 4000);
      return () => clearTimeout(t);
    }
  }, [location, navigate]);

  const filtered = useMemo(() => {
    if (!query.trim()) return records;
    const q = query.trim().toLowerCase();
    return records.filter(
      (r) =>
        r.fullName.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.department.toLowerCase().includes(q) ||
        r.mobile.includes(q)
    );
  }, [records, query]);

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      await deleteSubmission(id);
      setRecords((prev) => prev.filter((r) => r.id !== id));
      setFlash('Record deleted successfully.');
      setTimeout(() => setFlash(''), 4000);
    } catch (err) {
      setError('Could not delete the record. Please try again.');
    } finally {
      setDeletingId(null);
      setConfirmId(null);
    }
  };

  return (
    <Layout>
      <div className="d-flex justify-content-between align-items-start flex-wrap gap-2">
        <div>
          <h1 className="page-title">User Records</h1>
          <p className="page-subtitle">Browse, edit, and manage submitted user information.</p>
        </div>
        <Link to="/submissions/new" className="btn btn-accent">
          + Add New User
        </Link>
      </div>

      {flash && <div className="alert-soft-success mb-3">{flash}</div>}
      {error && <div className="alert-soft-danger mb-3">{error}</div>}

      <div className="panel">
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name, email, department, or mobile…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{ maxWidth: 360 }}
          />
        </div>

        {loading ? (
          <LoadingSpinner label="Loading records…" />
        ) : filtered.length === 0 ? (
          <div className="empty-state">
            {records.length === 0
              ? 'No records yet. Add your first user to get started.'
              : 'No records match your search.'}
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="records-table">
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>Department</th>
                  <th>Address</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id}>
                    <td>{r.fullName}</td>
                    <td>{r.email}</td>
                    <td style={{ fontFamily: 'var(--font-mono)' }}>{r.mobile}</td>
                    <td>
                      <span className="dept-badge">{r.department}</span>
                    </td>
                    <td style={{ maxWidth: 220, whiteSpace: 'normal' }}>{r.address}</td>
                    <td>
                      <div className="d-flex gap-2 justify-content-end">
                        <button
                          className="action-icon-btn edit"
                          title="Edit"
                          onClick={() => navigate(`/submissions/${r.id}/edit`)}
                        >
                          ✎
                        </button>

                        {confirmId === r.id ? (
                          <>
                            <button
                              className="action-icon-btn danger"
                              title="Confirm delete"
                              onClick={() => handleDelete(r.id)}
                              disabled={deletingId === r.id}
                            >
                              {deletingId === r.id ? '…' : '✓'}
                            </button>
                            <button
                              className="action-icon-btn"
                              title="Cancel"
                              onClick={() => setConfirmId(null)}
                            >
                              ✕
                            </button>
                          </>
                        ) : (
                          <button
                            className="action-icon-btn danger"
                            title="Delete"
                            onClick={() => setConfirmId(r.id)}
                          >
                            🗑
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  );
}
