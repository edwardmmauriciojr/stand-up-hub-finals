import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '80vh',
      textAlign: 'center',
      fontFamily: 'sans-serif',
      padding: '20px'
    }}>
      <div style={{ fontSize: '5rem', marginBottom: '10px' }}>🔍</div>
      <h1 style={{ fontSize: '2.2rem', color: '#0f172a', margin: '0 0 10px 0' }}>
        404 - Page Not Found
      </h1>
      <p style={{ color: '#64748b', fontSize: '1rem', maxWidth: '450px', margin: '0 0 30px 0', lineHeight: '1.5' }}>
        The page or workspace module you are looking for doesn't exist, has been moved, or you might not have authorization access to it.
      </p>
      <button
        onClick={() => navigate('/')}
        style={{
          padding: '12px 24px',
          backgroundColor: '#1e293b',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          fontSize: '0.95rem',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'background 0.2s'
        }}
      >
        Go Back to Home
      </button>
    </div>
  );
};

export default NotFound;