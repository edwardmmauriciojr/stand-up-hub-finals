import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';

const StudentDashboard = () => {
  const navigate = useNavigate();

  // Sample data simulating reports filed specifically by this student
  const [myReports] = useState([
    {
      id: 'rep_00185a',
      incidentType: 'Cyberbullying',
      incidentDate: '2026-06-25',
      status: 'Pending'
    }
  ]);

  return (
    <DashboardLayout>
      <div style={{ padding: '10px max(2%, 20px)', fontFamily: 'sans-serif' }}>
        
        {/* Welcome Header */}
        <header style={{ marginBottom: '30px' }}>
          <h1 style={{ color: '#0f172a', fontSize: '1.8rem', margin: '0 0 6px 0' }}>
            Hello, Student Portal
          </h1>
          <p style={{ color: '#475569', margin: 0, fontSize: '0.95rem' }}>
            Welcome to your safe space. Here you can monitor your reports, check school safety notices, and access helpful support materials.
          </p>
        </header>

        {/* Quick Actions Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          marginBottom: '40px'
        }}>
          {/* Action Card 1: File a New Report */}
          <div style={actionCardStyle}>
            <span style={{ fontSize: '2rem' }}>📝</span>
            <h3 style={{ margin: '15px 0 10px 0', color: '#1e293b' }}>File an Incident Report</h3>
            <p style={{ color: '#64748b', fontSize: '0.9rem', margin: '0 0 20px 0', lineHeight: '1.4' }}>
              Witnessed or experienced bullying behavior? Safely document it here. Reports can be 100% anonymous.
            </p>
            <button 
              onClick={() => navigate('/report')}
              style={actionButtonStyle('#ef4444')}
            >
              Start New Report
            </button>
          </div>

          {/* Action Card 2: View Safety Resources */}
          <div style={actionCardStyle}>
            <span style={{ fontSize: '2rem' }}>🛡️</span>
            <h3 style={{ margin: '15px 0 10px 0', color: '#1e293b' }}>Safety & Support Materials</h3>
            <p style={{ color: '#64748b', fontSize: '0.9rem', margin: '0 0 20px 0', lineHeight: '1.4' }}>
              Access educational items, anti-bullying policies, and helpful guides on managing conflict safely.
            </p>
            <button 
              onClick={() => alert('Opening educational resources module...')}
              style={actionButtonStyle('#3b82f6')}
            >
              Browse Materials
            </button>
          </div>
        </div>

        {/* Dynamic Activity Tracking Section */}
        <section style={{
          backgroundColor: '#fff',
          padding: '25px',
          borderRadius: '8px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#1e293b', marginTop: 0, marginBottom: '20px', fontSize: '1.2rem' }}>
            ⏳ Status of Your Filed Reports
          </h3>
          
          {myReports.length > 0 ? (
            myReports.map(report => (
              <div key={report.id} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '15px',
                backgroundColor: '#f8fafc',
                borderRadius: '6px',
                border: '1px solid #f1f5f9'
              }}>
                <div>
                  <span style={{ fontWeight: 'bold', color: '#475569', marginRight: '10px' }}>
                    #{report.id.substring(0, 6)}
                  </span>
                  <span style={{
                    padding: '3px 8px',
                    backgroundColor: '#e2e8f0',
                    borderRadius: '4px',
                    fontSize: '0.85rem',
                    color: '#334155'
                  }}>
                    {report.incidentType}
                  </span>
                  <div style={{ fontSize: '0.85rem', color: '#94a3b8', marginTop: '4px' }}>
                    Filed on: {report.incidentDate}
                  </div>
                </div>
                
                {/* Visual indicator representing status state */}
                <span style={{
                  padding: '4px 12px',
                  backgroundColor: '#fef3c7',
                  color: '#d97706',
                  borderRadius: '50px',
                  fontSize: '0.8rem',
                  fontWeight: '600'
                }}>
                  {report.status} Review
                </span>
              </div>
            ))
          ) : (
            <p style={{ color: '#94a3b8', margin: 0, fontSize: '0.95rem' }}>
              You haven't submitted any incident reports.
            </p>
          )}
        </section>

      </div>
    </DashboardLayout>
  );
};

// Styling Object Configurations
const actionCardStyle = {
  backgroundColor: '#fff',
  padding: '25px',
  borderRadius: '8px',
  boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
  border: '1px solid #e2e8f0',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start'
};

const actionButtonStyle = (color) => ({
  marginTop: 'auto',
  padding: '10px 18px',
  backgroundColor: color,
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  fontWeight: '600',
  fontSize: '0.9rem',
  cursor: 'pointer',
  transition: 'opacity 0.2s'
});

export default StudentDashboard;