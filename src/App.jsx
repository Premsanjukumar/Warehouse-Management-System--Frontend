import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { UserProvider } from './context/UserContext';
import Login from './pages/Login/Login';
import DashboardLayout from './layouts/DashboardLayout';
import ForgotPassword from './pages/ForgotPassword/ForgotPassword';
import AdminPoint from './pages/AdminPoint/AdminPoint';
import Overview from './pages/Overview/Overview';
import Profile from './pages/Profile/Profile';
import AdminForgotPassword from './pages/AdminPoint/AdminForgotPassword';

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Toaster 
          position="bottom-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#fff',
              color: '#0f172a',
              borderRadius: '16px',
              boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)',
              padding: '16px 24px',
              fontSize: '14px',
              fontWeight: '600',
            },
          }}
        />
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="admin" element={<AdminPoint />} />
            <Route path="admin/forgot-password" element={<AdminForgotPassword />} />
            <Route path="profile" element={<Profile />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;
