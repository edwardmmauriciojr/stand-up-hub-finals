import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '10px 30px',
      backgroundColor: '#1e293b',
      color: '#fff',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div className="navbar-logo">
        <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontSize: '1.5rem', fontWeight: 'bold' }}>
          ✊ Stand Up Hub
        </Link>
      </div>
      <ul style={{ display: 'flex', listStyle: 'none', gap: '20px', margin: 0, padding: 0 }}>
        <li><Link to="/" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Home</Link></li>
        <li><Link to="/report" style={{ color: '#cbd5e1', textDecoration: 'none' }}>File a Report</Link></li>
        <li><Link to="/dashboard/student" style={{ color: '#cbd5e1', textDecoration: 'none' }}>Dashboard</Link></li>
        <li>
          <Link to="/login" style={{
            backgroundColor: '#3b82f6',
            color: '#fff',
            padding: '6px 16px',
            borderRadius: '4px',
            textDecoration: 'none'
          }}>
            Login
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;