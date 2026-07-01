import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import { getSubmissions } from '../services/submissions';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();
  const displayName = user?.user_metadata?.full_name || user?.email || 'there';

  useEffect(() => {
    let mounted = true;
    getSubmissions()
      .then((data) => {
        if (mounted) setSubmissions(data);
      })
      .catch(() => {
        if (mounted) setError('Could not load dashboard data. Please try again.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const departmentCounts = submissions.reduce((acc, s) => {
    acc[s.department] = (acc[s.department] || 0) + 1;
    return acc;
  }, {});

  const topDepartments = Object.entries(departmentCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const recent = [...submissions]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <Layout>
      <h1 className="page-title">Welcome, {displayName} 👋</h1>
      <p className="page-subtitle">Here's a snapshot of what's happening in your directory.</p>

      {error && <div className="alert-soft-danger mb-3">{error}</div>}

      {loading ? (
        <LoadingSpinner label="Loading dashboard…" />
      ) : (
        <>
          <div className="row g-3 mb-4">
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="stat-card">
                <span className="eyebrow">Total Records</span>
                <span className="value">{submissions.length}</span>
              </div>
            </div>
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="stat-card">
                <span className="eyebrow">Departments</span>
                <span className="value">{Object.keys(departmentCounts).length}</span>
              </div>
            </div>
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="stat-card">
                <span className="eyebrow">Signed in as</span>
                <span className="value" style={{ fontSize: '1rem', wordBreak: 'break-word' }}>
                  {user?.email}
                </span>
              </div>
            </div>
            <div className="col-12 col-sm-6 col-lg-3">
              <div className="stat-card">
                <span className="eyebrow">Quick Action</span>
                <Link to="/submissions/new" className="btn btn-accent mt-1">
                  + Add New User
                </Link>
              </div>
            </div>
          </div>

          <div className="row g-3">
            <div className="col-12 col-lg-7">
              <div className="panel">
                <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>
                  Recently Added
                </h2>
                {recent.length === 0 ? (
                  <div className="empty-state">No records yet. Add your first user.</div>
                ) : (
                  <table className="records-table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Added</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recent.map((r) => (
                        <tr key={r.id}>
                          <td>{r.fullName}</td>
                          <td>
                            <span className="dept-badge">{r.department}</span>
                          </td>
                          <td>{new Date(r.createdAt).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
                <div className="mt-3">
                  <Link to="/submissions" className="btn btn-outline-soft btn-sm">
                    View all records →
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <div className="panel">
                <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>
                  Top Departments
                </h2>
                {topDepartments.length === 0 ? (
                  <div className="empty-state">No data yet.</div>
                ) : (
                  <div className="d-flex flex-column gap-2">
                    {topDepartments.map(([dept, count]) => (
                      <div
                        key={dept}
                        className="d-flex justify-content-between align-items-center"
                      >
                        <span>{dept}</span>
                        <span className="dept-badge">{count}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </Layout>
  );
}
