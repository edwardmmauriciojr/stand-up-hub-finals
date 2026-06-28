import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';

const Login = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    email: '',
    password: '',
    roleSelection: 'student' // Default dropdown simulator
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log('Logging in user credential session...', credentials);
    
    // Router simulation to demonstrate route landing destinations
    alert(`Successfully logged in as a ${credentials.roleSelection}! Redirecting...`);
    if (credentials.roleSelection === 'counselor') {
      navigate('/dashboard/counselor');
    } else {
      navigate('/dashboard/student');
    }
  };

  return (
    <MainLayout>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '70vh',
        fontFamily: 'sans-serif'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '420px',
          padding: '35px',
          backgroundColor: '#fff',
          borderRadius: '10px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '25px' }}>
            <span style={{ fontSize: '2.5rem' }}>🔐</span>
            <h2 style={{ margin: '10px 0 5px 0', color: '#0f172a' }}>Portal Access Sign-In</h2>
            <p style={{ margin: 0, color: '#64748b', fontSize: '0.9rem' }}>
              Welcome back to Stand Up Hub.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit}>
            {/* Email Input Field */}
            <div style={{ marginBottom: '18px' }}>
              <label style={labelStyle}>School Email Address</label>
              <input
                type="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                required
                placeholder="you@school.edu"
                style={inputStyle}
              />
            </div>

            {/* Password Input Field */}
            <div style={{ marginBottom: '18px' }}>
              <label style={labelStyle}>Account Security Password</label>
              <input
                type="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
                style={inputStyle}
              />
            </div>

            {/* Role Simulation Dropdown (Temporary helper for structural interface testing) */}
            <div style={{ marginBottom: '25px' }}>
              <label style={labelStyle}>Access Domain Role</label>
              <select
                name="roleSelection"
                value={credentials.roleSelection}
                onChange={handleChange}
                style={inputStyle}
              >
                <option value="student">Student Portal Account</option>
                <option value="counselor">Guidance Counselor Desk</option>
                <option value="teacher">Faculty Teacher Board</option>
                <option value="admin">System Administration Hub</option>
              </select>
            </div>

            {/* Submit Action Button */}
            <button type="submit" style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#1e293b',
              color: '#fff',
              border: 'none',
              borderRadius: '6px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}>
              Authenticate & Enter
            </button>
          </form>

          {/* Bottom Navigation Alternate Redirection Router Trigger */}
          <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '0.9rem' }}>
            <span style={{ color: '#64748b' }}>Need an authorized profile? </span>
            <Link to="/" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '500' }}>
              Register Profile
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

// Internal scoping css baseline objects
const labelStyle = {
  display: 'block',
  marginBottom: '6px',
  fontSize: '0.88rem',
  fontWeight: '600',
  color: '#475569'
};

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  border: '1px solid #cbd5e1',
  borderRadius: '6px',
  boxSizing: 'border-box',
  fontSize: '0.95rem',
  color: '#334155'
};

export default Login;