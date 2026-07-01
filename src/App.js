import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import FormSubmission from './pages/FormSubmission';
import ViewRecords from './pages/ViewRecords';
import PrivateRoute from './components/PrivateRoute';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />

          <Route
            path="/submissions"
            element={
              <PrivateRoute>
                <ViewRecords />
              </PrivateRoute>
            }
          />

          <Route
            path="/submissions/new"
            element={
              <PrivateRoute>
                <FormSubmission />
              </PrivateRoute>
            }
          />

          <Route
            path="/submissions/:id/edit"
            element={
              <PrivateRoute>
                <FormSubmission />
              </PrivateRoute>
            }
          />

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
