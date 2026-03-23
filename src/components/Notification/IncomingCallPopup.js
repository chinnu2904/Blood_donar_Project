import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Box, Avatar } from '@mui/material';
import { Phone, PhoneMissed } from '@mui/icons-material';

const IncomingCallPopup = ({ open, callData, onAccept, onDecline, onClose }) => {
  if (!callData) return null;
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white' }}>Incoming Call</DialogTitle>
      <DialogContent>
        <Box textAlign="center" py={2}>
          <Avatar sx={{ width: 60, height: 60, bgcolor: 'primary.light', mx: 'auto', mb: 2 }}><Phone /></Avatar>
          <Typography variant="body1">{callData.message}</Typography>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onAccept} variant="contained" color="success" startIcon={<Phone />}>Accept</Button>
        <Button onClick={onDecline} variant="outlined" color="error" startIcon={<PhoneMissed />}>Decline</Button>
      </DialogActions>
    </Dialog>
  );
};

export default IncomingCallPopup;
