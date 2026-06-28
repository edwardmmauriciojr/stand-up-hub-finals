import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MainLayout = ({ children }) => {
  return (
    <div className="main-layout">
      <Navbar />
      <main className="main-content" style={{ minHeight: '80vh', padding: '20px' }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;