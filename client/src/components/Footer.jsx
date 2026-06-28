import React from 'react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#0f172a',
      color: '#94a3b8',
      padding: '30px 20px',
      textAlign: 'center',
      borderTop: '1px solid #1e293b',
      fontFamily: 'sans-serif',
      fontSize: '0.9rem',
      marginTop: 'auto'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p style={{ margin: '0 0 10px 0', color: '#cbd5e1', fontWeight: '500' }}>
          ✊ Stand Up Hub Portal — Creating Safer School Environments
        </p>
        <p style={{ margin: '0 0 15px 0', fontSize: '0.85rem', lineHeight: '1.4' }}>
          This portal supports schools in creating a safer and more inclusive learning environment, consistent with widely recommended school bullying prevention practices. If you are experiencing an immediate emergency, please contact local emergency authorities or school security staff directly.
        </p>
        <div style={{
          borderTop: '1px solid #1e293b',
          paddingTop: '15px',
          fontSize: '0.8rem',
          color: '#64748b'
        }}>
          &copy; {new Date().getFullYear()} Stand Up Hub. All rights reserved. Confidentiality & Privacy Guaranteed.
        </div>
      </div>
    </footer>
  );
};

export default Footer;