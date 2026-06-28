import React, { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import ReportTable from '../components/ReportTable';

const CounselorDashboard = () => {
  // Sample mock reports data to simulate database records
  const [mockReports, setMockReports] = useState([
    {
      id: 'rep_00185a',
      isAnonymous: true,
      reporterName: '',
      incidentType: 'Cyberbullying',
      incidentDate: '2026-06-25',
      location: 'Online Chatroom',
      status: 'Pending'
    },
    {
      id: 'rep_00294b',
      isAnonymous: false,
      reporterName: 'Alex Mercer',
      incidentType: 'Physical',
      incidentDate: '2026-06-24',
      location: 'Gym Locker Room',
      status: 'Under Investigation'
    },
    {
      id: 'rep_00311c',
      isAnonymous: false,
      reporterName: 'Jamie Smith',
      incidentType: 'Verbal',
      incidentDate: '2026-06-20',
      location: 'Main Cafeteria',
      status: 'Resolved'
    }
  ]);

  const handleReviewCase = (reportId) => {
    alert(`Opening detailed investigation file for case record: #${reportId.substring(0, 6)}`);
    // This function will connect to your Node.js backend API later to fetch full logs
  };

  return (
    <DashboardLayout>
      <div style={{ padding: '10px max(2%, 20px)' }}>
        
        {/* Header Summary Section */}
        <header style={{ marginBottom: '30px', display: 'flex', justifyContent: 'between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
          <div>
            <h1 style={{ color: '#0f172a', fontSize: '1.8rem', margin: '0 0 6px 0' }}>
              Counselor Action Center
            </h1>
            <p style={{ color: '#475569', margin: 0, fontSize: '0.95rem' }}>
              Monitor ongoing student support tickets, manage incident alerts, and document tracking details.
            </p>
          </div>
        </header>

        {/* Dashboard Analytics Quick Stats Panel */}
        <section style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '30px'
        }}>
          <div style={statCardStyle('#eff6ff', '#2563eb')}>
            <h3>{mockReports.filter(r => r.status === 'Pending').length}</h3>
            <p>New Reports Received</p>
          </div>
          <div style={statCardStyle('#fef3c7', '#d97706')}>
            <h3>{mockReports.filter(r => r.status === 'Under Investigation').length}</h3>
            <p>Active Investigations</p>
          </div>
          <div style={statCardStyle('#dcfce7', '#16a34a')}>
            <h3>{mockReports.filter(r => r.status === 'Resolved').length}</h3>
            <p>Cases Resolved</p>
          </div>
        </section>

        {/* Main Incident Interactive Table Component */}
        <h3 style={{ color: '#334155', marginBottom: '15px', fontSize: '1.2rem' }}>📋 Incoming Incident Log</h3>
        <ReportTable reports={mockReports} onViewDetails={handleReviewCase} />

      </div>
    </DashboardLayout>
  );
};

// Quick style utility for analytics cards
const statCardStyle = (bg, color) => ({
  backgroundColor: bg,
  padding: '20px',
  borderRadius: '8px',
  borderLeft: `5px solid ${color}`,
  fontFamily: 'sans-serif',
  boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  margin: 0,
  minWidth: '150px',
  '& h3': { margin: '0 0 5px 0', fontSize: '1.8rem', color: '#1e293b' },
  '& p': { margin: 0, color: '#475569', fontSize: '0.9rem', fontWeight: '500' }
});

export default CounselorDashboard;