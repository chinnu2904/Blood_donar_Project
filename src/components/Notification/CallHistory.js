import React from 'react';
import { Paper, Typography, List, ListItem, ListItemText, ListItemAvatar, Avatar } from '@mui/material';
import { Phone } from '@mui/icons-material';

const CallHistory = ({ calls = [] }) => {
  return (
    <Paper elevation={3} sx={{ p: 2 }}>
      <Typography variant="h6" gutterBottom>Call History</Typography>
      <List>
        {calls.length === 0 ? (
          <ListItem><ListItemText primary="No calls yet" /></ListItem>
        ) : (
          calls.map(call => (
            <ListItem key={call.id} divider>
              <ListItemAvatar><Avatar><Phone /></Avatar></ListItemAvatar>
              <ListItemText primary={call.donorName} secondary={new Date(call.timestamp).toLocaleString()} />
            </ListItem>
          ))
        )}
      </List>
    </Paper>
  );
};

export default CallHistory;
