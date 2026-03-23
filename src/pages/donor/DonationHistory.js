import React, { useState, useEffect } from 'react';
import { Container, Typography, Card, CardContent, Box, LinearProgress, Chip, Paper } from '@mui/material';
import { CalendarToday, Bloodtype } from '@mui/icons-material';
import axios from 'axios';

const DonationHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/donors/history')
      .then(res => setHistory(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LinearProgress />;

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>📜 Donation History</Typography>
      {history.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}><Typography variant="h6">No donation history yet</Typography></Paper>
      ) : (
        history.map(donation => (
          <Card key={donation.id} sx={{ mb: 2 }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6">{donation.hospital}</Typography>
                <Chip label="Completed" color="success" size="small" />
              </Box>
              <Box display="flex" gap={3}>
                <Box display="flex" alignItems="center"><CalendarToday sx={{ fontSize: 20, mr: 1 }} /><Typography>{new Date(donation.date).toLocaleDateString()}</Typography></Box>
                <Box display="flex" alignItems="center"><Bloodtype sx={{ fontSize: 20, mr: 1 }} /><Typography>{donation.bloodGroup}</Typography></Box>
                <Typography color="primary.main">+{donation.rewardPoints} points</Typography>
              </Box>
            </CardContent>
          </Card>
        ))
      )}
    </Container>
  );
};

export default DonationHistory;
