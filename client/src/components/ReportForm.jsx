import React, { useState } from 'react';

const ReportForm = () => {
  const [formData, setFormData] = useState({
    isAnonymous: false,
    reporterName: '',
    incidentDate: '',
    location: '',
    incidentType: 'Verbal',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Temporary console log until backend is connected
    console.log('Submitting Incident Report:', formData);
    alert('Thank you. Your report has been documented safely.');
    
    // Clear form after submission
    setFormData({
      isAnonymous: false,
      reporterName: '',
      incidentDate: '',
      location: '',
      incidentType: 'Verbal',
      description: ''
    });
  };

  return (
    <div style={{
      maxWidth: '600px',
      margin: '20px auto',
      padding: '30px',
      backgroundColor: '#fff',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
    }}>
      <h2 style={{ marginBottom: '20px', color: '#1e293b' }}>📝 Submit Incident Report</h2>
      
      <form onSubmit={handleSubmit}>
        
        {/* Anonymous Toggle */}
        <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <input
            type="checkbox"
            id="isAnonymous"
            name="isAnonymous"
            checked={formData.isAnonymous}
            onChange={handleChange}
            style={{ width: '18px', height: '18px', cursor: 'pointer' }}
          />
          <label htmlFor="isAnonymous" style={{ fontWeight: '600', color: '#475569', cursor: 'pointer' }}>
            Submit this report anonymously
          </label>
        </div>

        {/* Reporter Name (Hidden if Anonymous) */}
        {!formData.isAnonymous && (
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Your Name</label>
            <input
              type="text"
              name="reporterName"
              value={formData.reporterName}
              onChange={handleChange}
              required
              placeholder="Enter your full name"
              style={inputStyle}
            />
          </div>
        )}

        {/* Incident Date & Location Row */}
        <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Date of Incident</label>
            <input
              type="date"
              name="incidentDate"
              value={formData.incidentDate}
              onChange={handleChange}
              required
              style={inputStyle}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Location / Place</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              placeholder="e.g., Cafeteria, Hallway, Online"
              style={inputStyle}
            />
          </div>
        </div>

        {/* Type of Bullying Dropdown */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Type of Bullying</label>
          <select
            name="incidentType"
            value={formData.incidentType}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="Verbal">Verbal (Teasing, threats, name-calling)</option>
            <option value="Physical">Physical (Hitting, kicking, tripping)</option>
            <option value="Social">Social/Relational (Exclusion, spreading rumors)</option>
            <option value="Cyberbullying">Cyberbullying (Online harassment, chat messages)</option>
          </select>
        </div>

        {/* Detailed Description */}
        <div style={{ marginBottom: '25px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Incident Details</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            rows="5"
            placeholder="Please describe what happened in as much detail as you can comfortably provide..."
            style={{ ...inputStyle, resize: 'vertical' }}
          />
        </div>

        {/* Submit Button */}
        <button type="submit" style={{
          width: '100%',
          padding: '12px',
          backgroundColor: '#ef4444',
          color: '#fff',
          border: 'none',
          borderRadius: '6px',
          fontSize: '1rem',
          fontWeight: '600',
          cursor: 'pointer',
          transition: 'background 0.2s'
        }}>
          Securely Submit Report
        </button>

      </form>
    </div>
  );
};

// Global shared style variable for the form inputs
const inputStyle = {
  width: '100%',
  padding: '10px',
  border: '1px solid #cbd5e1',
  borderRadius: '6px',
  boxSizing: 'border-box',
  fontSize: '0.95rem'
};

export default ReportForm;