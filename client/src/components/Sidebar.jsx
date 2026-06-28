import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside style={{
      width: '240px',
      backgroundColor: '#0f172a',
      color: '#fff',
      padding: '20px 15px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    }}>
      <h4 style={{ color: '#64748b', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em', margin: '0 0 10px 10px' }}>
        Navigation
      </h4>
      <Link to="/dashboard/student" style={sidebarLinkStyle}>📊 Dashboard Overview</Link>
      <Link to="/report" style={sidebarLinkStyle}>📝 Submit Incident Report</Link>
      
      <h4 style={{ color: '#64748b', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em', margin: '20px 0 10px 10px' }}>
        Account
      </h4>
      <Link to="/" style={sidebarLinkStyle}>🔔 Notifications</Link>
      <Link to="/" style={sidebarLinkStyle}>👤 User Profile</Link>
    </aside>
  );
};

// Simple inline styling variable for cleaner modular links
const sidebarLinkStyle = {
  color: '#94a3b8',
  textDecoration: 'none',
  padding: '10px',
  borderRadius: '6px',
  display: 'block',
  transition: 'background 0.2s',
};

export default Sidebar;