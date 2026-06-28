import React from 'react';
import StatusBadge from './StatusBadge';

const ReportTable = ({ reports, onViewDetails }) => {
  return (
    <div style={{
      width: '100%',
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)',
      overflowX: 'auto'
    }}>
      <table style={{
        width: '100%',
        borderCollapse: 'collapse',
        textAlign: 'left',
        fontFamily: 'sans-serif',
        fontSize: '0.95rem'
      }}>
        <thead>
          <tr style={{ backgroundColor: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
            <th style={thStyle}>Report ID</th>
            <th style={thStyle}>Reporter</th>
            <th style={thStyle}>Type</th>
            <th style={thStyle}>Date Filed</th>
            <th style={thStyle}>Location</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reports && reports.length > 0 ? (
            reports.map((report) => (
              <tr key={report.id} style={{ borderBottom: '1px solid #f1f5f9', transition: 'background 0.2s' }}>
                <td style={{ ...tdStyle, fontWeight: 'bold', color: '#64748b' }}>#{report.id.substring(0, 6)}</td>
                <td style={tdStyle}>{report.isAnonymous ? <em>Anonymous Student</em> : report.reporterName}</td>
                <td style={tdStyle}>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '0.85rem',
                    backgroundColor: '#f1f5f9',
                    color: '#334155',
                    fontWeight: '500'
                  }}>
                    {report.incidentType}
                  </span>
                </td>
                <td style={tdStyle}>{report.incidentDate}</td>
                <td style={tdStyle}>{report.location}</td>
                <td style={tdStyle}>
                  {/* Passing the actual processing state status string down */}
                  <StatusBadge status={report.status} />
                </td>
                <td style={tdStyle}>
                  <button 
                    onClick={() => onViewDetails(report.id)}
                    style={{
                      padding: '6px 12px',
                      backgroundColor: '#3b82f6',
                      color: '#fff',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '0.85rem',
                      fontWeight: '500'
                    }}
                  >
                    Review Case
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ ...tdStyle, textAlign: 'center', color: '#94a3b8', padding: '40px' }}>
                No active incident reports filed.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

// Global shared style variables for table element scaling
const thStyle = {
  padding: '14px 16px',
  color: '#475569',
  fontWeight: '600',
};

const tdStyle = {
  padding: '14px 16px',
  color: '#334155',
  verticalAlign: 'middle'
};

export default ReportTable;