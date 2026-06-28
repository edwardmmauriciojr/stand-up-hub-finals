import React from 'react';
import DashboardLayout from '../layouts/DashboardLayout';
import ReportForm from '../components/ReportForm';

const ReportBullying = () => {
  return (
    <DashboardLayout>
      <div style={{ padding: '10px max(2%, 20px)' }}>
        <header style={{ marginBottom: '25px' }}>
          <h1 style={{ color: '#0f172a', fontSize: '1.8rem', margin: '0 0 8px 0' }}>
            Incident Reporting Portal
          </h1>
          <p style={{ color: '#475569', margin: 0, fontSize: '0.95rem', lineHeight: '1.5' }}>
            Your safety and privacy are our top priorities. Use this form to safely document or alert administrators about school bullying behaviors. Reports can be completed completely anonymously.
          </p>
        </header>

        {/* The Core Interactive Reporting Form Module */}
        <ReportForm />
      </div>
    </DashboardLayout>
  );
};

export default ReportBullying;