import React from 'react';
import { useAuth } from '../../context/AuthContext';

const DonorDashboard = () => {
  const { user } = useAuth();
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>Donor Dashboard (working)</h1>
      <p>Welcome, {user?.email}!</p>
    </div>
  );
};

export default DonorDashboard;
