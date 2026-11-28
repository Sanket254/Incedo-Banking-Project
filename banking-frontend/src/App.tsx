import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage';
import CustomerDashboard from './pages/CustomerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { Landmark, LogOut, Info, X } from 'lucide-react';
import './App.css';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;
  const [showInfo, setShowInfo] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <>
      <nav className="navbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div className="navbar-brand" style={{ cursor: 'pointer' }} onClick={() => navigate(user?.role === 'Admin' ? '/admin' : '/dashboard')}>
            <Landmark size={24} />
            <span>Incedo Digital Banking</span>
          </div>
          
          <button 
            onClick={(e) => { e.stopPropagation(); setShowInfo(true); }}
            style={{ 
              background: 'none', border: 'none', cursor: 'pointer', 
              display: 'flex', alignItems: 'center', padding: 0, marginTop: '2px'
            }}
            title="Developer Info"
          >
            <Info size={20} color="#10b981" />
          </button>
        </div>

        {user && (
          <div className="navbar-user">
            <span>
              {user.firstName} {user.lastName}
            </span>
            <span className="badge">{user.role}</span>
            <button
              className="btn btn-outline"
              style={{ color: '#fff', borderColor: '#475569', padding: '0.4rem 0.8rem' }}
              onClick={handleLogout}
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        )}
      </nav>

      {/* Developer Info Modal */}
      {showInfo && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 9999,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <div style={{
            background: '#fff', padding: '1.5rem 2rem', borderRadius: '12px',
            maxWidth: '400px', width: '90%', position: 'relative',
            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', color: '#0f172a'
          }}>
            <button 
              onClick={() => setShowInfo(false)}
              style={{ position: 'absolute', top: '12px', right: '12px', background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <X size={20} color="#64748b" />
            </button>
            <h3 style={{ marginTop: 0, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1e293b' }}>
              <Info size={22} color="#10b981" /> Developer Profile
            </h3>
            <p style={{ margin: '0 0 1rem 0', fontWeight: 600, fontSize: '1.1rem' }}>
              Made by Sanket Kashyap
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.95rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <span style={{ fontWeight: 600, color: '#64748b', minWidth: '60px' }}>GitHub:</span> 
                <a href="https://github.com/Sanket254" target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'none' }}>
                  github.com/Sanket254
                </a>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <span style={{ fontWeight: 600, color: '#64748b', minWidth: '60px' }}>Email:</span> 
                <a href="mailto:sanketkashyap.jsr@gmail.com" style={{ color: '#2563eb', textDecoration: 'none' }}>
                  sanketkashyap.jsr@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/dashboard" element={<CustomerDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;