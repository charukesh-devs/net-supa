import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  createSubmission,
  getSubmission,
  updateSubmission,
} from '../services/submissions';

const DEPARTMENTS = [
  'Engineering',
  'Human Resources',
  'Sales',
  'Marketing',
  'Finance',
  'Operations',
  'Customer Support',
  'Other',
];

const EMPTY_FORM = {
  fullName: '',
  email: '',
  mobile: '',
  department: '',
  address: '',
};

function validate(form) {
  const errors = {};

  if (!form.fullName.trim()) errors.fullName = 'Full name is required.';
  else if (form.fullName.trim().length < 2) errors.fullName = 'Full name is too short.';

  if (!form.email.trim()) errors.email = 'Email is required.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = 'Enter a valid email address.';

  if (!form.mobile.trim()) errors.mobile = 'Mobile number is required.';
  else if (!/^\d{10}$/.test(form.mobile.trim()))
    errors.mobile = 'Mobile number must be exactly 10 digits.';

  if (!form.department.trim()) errors.department = 'Please select a department.';

  if (!form.address.trim()) errors.address = 'Address is required.';

  return errors;
}

export default function FormSubmission() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  useEffect(() => {
    if (!isEditMode) return;
    let mounted = true;
    getSubmission(id)
      .then((data) => {
        if (mounted) {
          const { fullName, email, mobile, department, address } = data;
          setForm({ fullName, email, mobile, department, address });
        }
      })
      .catch(() => {
        if (mounted) setServerError('Could not load the record for editing.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [id, isEditMode]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      if (isEditMode) {
        await updateSubmission(id, form);
      } else {
        await createSubmission(form);
      }
      navigate('/submissions', {
        state: { flash: isEditMode ? 'Record updated successfully.' : 'Record added successfully.' },
      });
    } catch (err) {
      setServerError(err.message || 'Something went wrong while saving. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <h1 className="page-title">{isEditMode ? 'Edit User Record' : 'Add New User'}</h1>
      <p className="page-subtitle">
        {isEditMode
          ? 'Update the details below and save your changes.'
          : 'Fill in the details below to create a new user record.'}
      </p>

      <div className="panel" style={{ maxWidth: 640 }}>
        {loading ? (
          <LoadingSpinner label="Loading record…" />
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            {serverError && <div className="alert-soft-danger mb-3">{serverError}</div>}

            <div className="mb-3">
              <label className="form-label" htmlFor="fullName">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                className={`form-control${errors.fullName ? ' is-invalid' : ''}`}
                value={form.fullName}
                onChange={handleChange('fullName')}
                placeholder="e.g. Kavya Nair"
              />
              {errors.fullName && <div className="invalid-feedback d-block">{errors.fullName}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                className={`form-control${errors.email ? ' is-invalid' : ''}`}
                value={form.email}
                onChange={handleChange('email')}
                placeholder="e.g. kavya.nair@example.com"
              />
              {errors.email && <div className="invalid-feedback d-block">{errors.email}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label" htmlFor="mobile">
                Mobile Number
              </label>
              <input
                id="mobile"
                type="tel"
                className={`form-control${errors.mobile ? ' is-invalid' : ''}`}
                value={form.mobile}
                onChange={handleChange('mobile')}
                placeholder="10-digit mobile number"
                maxLength={10}
              />
              {errors.mobile && <div className="invalid-feedback d-block">{errors.mobile}</div>}
            </div>

            <div className="mb-3">
              <label className="form-label" htmlFor="department">
                Department
              </label>
              <select
                id="department"
                className={`form-select${errors.department ? ' is-invalid' : ''}`}
                value={form.department}
                onChange={handleChange('department')}
              >
                <option value="">Select a department</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              {errors.department && (
                <div className="invalid-feedback d-block">{errors.department}</div>
              )}
            </div>

            <div className="mb-4">
              <label className="form-label" htmlFor="address">
                Address
              </label>
              <textarea
                id="address"
                className={`form-control${errors.address ? ' is-invalid' : ''}`}
                rows={3}
                value={form.address}
                onChange={handleChange('address')}
                placeholder="Street, city, state"
              />
              {errors.address && <div className="invalid-feedback d-block">{errors.address}</div>}
            </div>

            <div className="d-flex gap-2">
              <button type="submit" className="btn btn-accent" disabled={submitting}>
                {submitting ? 'Saving…' : isEditMode ? 'Save Changes' : 'Submit'}
              </button>
              <button
                type="button"
                className="btn btn-outline-soft"
                onClick={() => navigate('/submissions')}
                disabled={submitting}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </Layout>
  );
}
