import React, { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';

const TeacherDashboard = () => {
  // Sample data simulating active alerts or bulletin items for teachers
  const [announcements] = useState([
    { id: 1, title: 'Anti-Bullying Week Seminars', date: '2026-06-20', content: 'Mandatory awareness sessions will take place next Tuesday during Homeroom period.' },
    { id: 2, title: 'Updated Crisis Response Policy', date: '2026-06-18', content: 'Please review the updated behavioral incident checklist uploaded inside the resources tab.' }
  ]);

  return (
    <DashboardLayout>
      <div style={{ padding: '10px max(2%, 20px)', fontFamily: 'sans-serif' }}>
        
        {/* Welcome Header */}
        <header style={{ marginBottom: '30px' }}>
          <h1 style={{ color: '#0f172a', fontSize: '1.8rem', margin: '0 0 6px 0' }}>
            Faculty & Teacher Board
          </h1>
          <p style={{ color: '#475569', margin: 0, fontSize: '0.95rem' }}>
            Monitor classroom environment bulletins, post student announcements, and check official reporting guidelines.
          </p>
        </header>

        {/* Quick Informational Grid */}
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '30px' }}>
          <div style={{ ...infoCardStyle, borderLeft: '5px solid #10b981' }}>
            <h4 style={{ margin: '0 0 5px 0', color: '#047857' }}>Active Monitoring</h4>
            <p style={{ margin: 0, fontSize: '0.9rem', color: '#334155' }}>
              If a student discloses an incident to you directly, please guide them to submit a confidential ticket or alert your assigned campus counselor.
            </p>
          </div>
        </div>

        {/* Announcements List */}
        <section style={{
          backgroundColor: '#fff',
          padding: '25px',
          borderRadius: '8px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#1e293b', marginTop: 0, marginBottom: '20px', fontSize: '1.2rem' }}>
            📢 Campus Safety Bulletins
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {announcements.map(item => (
              <div key={item.id} style={{ padding: '15px', backgroundColor: '#f8fafc', borderRadius: '6px', border: '1px solid #f1f5f9' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                  <strong style={{ color: '#1e293b' }}>{item.title}</strong>
                  <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{item.date}</span>
                </div>
                <p style={{ margin: 0, fontSize: '0.9rem', color: '#475569', lineHeight: '1.4' }}>{item.content}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </DashboardLayout>
  );
};

const infoCardStyle = {
  backgroundColor: '#fff',
  padding: '20px',
  borderRadius: '8px',
  boxShadow: '0 2px 4px rgba(0,0,0,0.01)',
  border: '1px solid #e2e8f0',
  flex: 1,
  minWidth: '280px'
};

export default TeacherDashboard;