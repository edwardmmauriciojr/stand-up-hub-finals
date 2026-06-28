import React from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';

const Home = () => {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <div style={{ fontFamily: 'sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        
        {/* Hero Section */}
        <header style={{
          textAlign: 'center',
          padding: '60px 20px',
          backgroundColor: '#f8fafc',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          marginBottom: '40px'
        }}>
          <h1 style={{ fontSize: '2.5rem', color: '#0f172a', margin: '0 0 16px 0' }}>
            A Safe, Anonymous Space to Stand Up
          </h1>
          <p style={{ fontSize: '1.1rem', color: '#475569', maxWidth: '700px', margin: '0 auto 30px auto', lineHeight: '1.6' }}>
            The Stand Up Hub Portal helps schools prevent, monitor, and address bullying incidents. 
            We provide a confidential way to report issues while promoting safety, awareness, and trust across our school community.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', flexWrap: 'wrap' }}>
            <button 
              onClick={() => navigate('/report')}
              style={{
                padding: '12px 24px',
                backgroundColor: '#ef4444',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              🚨 File a Confidential Report
            </button>
            <button 
              onClick={() => navigate('/login')}
              style={{
                padding: '12px 24px',
                backgroundColor: '#1e293b',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                fontSize: '1rem',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Sign In to Portal
            </button>
          </div>
        </header>

        {/* Informational Core Pillars Section */}
        <section style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px',
          marginBottom: '40px'
        }}>
          <div style={pillarCardStyle}>
            <span style={{ fontSize: '2rem' }}>🔒</span>
            <h3 style={{ color: '#1e293b', margin: '10px 0' }}>100% Confidential</h3>
            <p style={{ color: '#64748b', fontSize: '0.95rem', margin: 0, lineHeight: '1.5' }}>
              Your safety comes first. Choose to submit incident descriptions anonymously, shielding your personal profile completely from view.
            </p>
          </div>

          <div style={pillarCardStyle}>
            <span style={{ fontSize: '2rem' }}>🤝</span>
            <h3 style={{ color: '#1e293b', margin: '10px 0' }}>Dedicated Oversight</h3>
            <p style={{ color: '#64748b', fontSize: '0.95rem', margin: 0, lineHeight: '1.5' }}>
              Submitted logs route directly to guidance counselors and school administrators to ensure timely tracking, evaluation, and support.
            </p>
          </div>

          <div style={pillarCardStyle}>
            <span style={{ fontSize: '2rem' }}>📚</span>
            <h3 style={{ color: '#1e293b', margin: '10px 0' }}>Educational Focus</h3>
            <p style={{ color: '#64748b', fontSize: '0.95rem', margin: 0, lineHeight: '1.5' }}>
              Access anti-bullying guides, interactive media resources, and supportive materials designed to foster inclusive learning spaces.
            </p>
          </div>
        </section>

      </div>
    </MainLayout>
  );
};

// Styling Object Configurations
const pillarCardStyle = {
  backgroundColor: '#fff',
  padding: '25px',
  borderRadius: '8px',
  border: '1px solid #e2e8f0',
  boxShadow: '0 2px 4px rgba(0,0,0,0.01)'
};

export default Home;