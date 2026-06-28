import React from 'react';

const StatusBadge = ({ status }) => {
  // Define custom styles matching each phase of the case investigation
  const getStatusStyles = (currentStatus) => {
    switch (currentStatus?.toLowerCase()) {
      case 'pending':
        return {
          backgroundColor: '#fef3c7', // light amber
          color: '#d97706',
          text: 'Pending Review'
        };
      case 'under investigation':
      case 'investigating':
        return {
          backgroundColor: '#dbeafe', // light blue
          color: '#2563eb',
          text: 'Investigating'
        };
      case 'resolved':
        return {
          backgroundColor: '#dcfce7', // light green
          color: '#16a34a',
          text: 'Resolved'
        };
      case 'action taken':
        return {
          backgroundColor: '#f3e8ff', // light purple
          color: '#9333ea',
          text: 'Action Taken'
        };
      default:
        return {
          backgroundColor: '#f1f5f9', // light gray
          color: '#64748b',
          text: status || 'Unknown'
        };
    }
  };

  const config = getStatusStyles(status);

  return (
    <span style={{
      display: 'inline-block',
      padding: '4px 10px',
      borderRadius: '50px',
      fontSize: '0.8rem',
      fontWeight: '600',
      textAlign: 'center',
      whiteSpace: 'nowrap',
      backgroundColor: config.backgroundColor,
      color: config.color
    }}>
      {config.text}
    </span>
  );
};

export default StatusBadge;