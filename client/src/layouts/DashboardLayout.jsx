import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const DashboardLayout = ({ children }) => {
  return (
    <div className="dashboard-layout">
      <Navbar />
      <div className="dashboard-container" style={{ display: 'flex', minHeight: '90vh' }}>
        <Sidebar />
        <main className="dashboard-content" style={{ flex: 1, padding: '20px', backgroundColor: '#f9f9f9' }}>
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;