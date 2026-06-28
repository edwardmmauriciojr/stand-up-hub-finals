import React, { useState } from 'react';
import DashboardLayout from '../layouts/DashboardLayout';

const AdminDashboard = () => {
  // Sample data simulating user management accounts across the system
  const [userRoles] = useState([
    { id: 'u_101', name: 'Sarah Jenkins', email: 's.jenkins@school.edu', role: 'Counselor' },
    { id: 'u_102', name: 'Robert Chen', email: 'r.chen@school.edu', role: 'Teacher' }
  ]);

  return (
    <DashboardLayout>
      <div style={{ padding: '10px max(2%, 20px)', fontFamily: 'sans-serif' }}>
        
        {/* Welcome Header */}
        <header style={{ marginBottom: '30px' }}>
          <h1 style={{ color: '#0f172a', fontSize: '1.8rem', margin: '0 0 6px 0' }}>
            System Administration Hub
          </h1>
          <p style={{ color: '#475569', margin: 0, fontSize: '0.95rem' }}>
            Manage platform security infrastructure, configure custom roles, and access master system access audit logs.
          </p>
        </header>

        {/* Global Admin Panels */}
        <section style={{
          backgroundColor: '#fff',
          padding: '25px',
          borderRadius: '8px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.02)',
          border: '1px solid #e2e8f0'
        }}>
          <h3 style={{ color: '#1e293b', marginTop: 0, marginBottom: '20px', fontSize: '1.2rem' }}>
            🛡️ Staff Account Access Control
          </h3>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                  <th style={{ padding: '12px' }}>Staff Name</th>
                  <th style={{ padding: '12px' }}>Email Address</th>
                  <th style={{ padding: '12px' }}>Assigned Domain Role</th>
                  <th style={{ padding: '12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {userRoles.map(user => (
                  <tr key={user.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '12px', fontWeight: '500' }}>{user.name}</td>
                    <td style={{ padding: '12px', color: '#475569' }}>{user.email}</td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ padding: '4px 8px', backgroundColor: '#e0f2fe', color: '#0369a1', borderRadius: '4px', fontWeight: '600', fontSize: '0.8rem' }}>
                        {user.role}
                      </span>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <button 
                        onClick={() => alert(`Modify settings permissions for account: ${user.name}`)}
                        style={{ padding: '4px 8px', backgroundColor: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}
                      >
                        Edit Permissions
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </DashboardLayout>
  );
};

export default AdminDashboard;