import React from 'react';
import { Paper, Typography, Box } from '@mui/material';

const DonorMap = ({ hospitalLocation, donors, onDonorSelect, height = '400px' }) => {
  return (
    <Paper elevation={3} sx={{ p: 2, height }}>
      <Typography variant="h6" gutterBottom>🗺️ Live Donor Map</Typography>
      <Box sx={{ bgcolor: '#f0f0f0', height: `calc(${height} - 80px)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography color="text.secondary">Map integration coming soon</Typography>
      </Box>
    </Paper>
  );
};

export default DonorMap;
