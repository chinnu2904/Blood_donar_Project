import React from 'react';
import { Paper, Typography, Box, Switch, FormControlLabel } from '@mui/material';

const LiveLocationTracker = ({ donorId, onLocationUpdate }) => {
  return (
    <Paper elevation={3} sx={{ p: 2 }}>
      <Typography variant="h6">📍 Live Location Tracking</Typography>
      <FormControlLabel control={<Switch />} label="Enable location sharing" />
      <Box sx={{ mt: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
        <Typography variant="body2" color="text.secondary">Location tracking will appear here</Typography>
      </Box>
    </Paper>
  );
};

export default LiveLocationTracker;
