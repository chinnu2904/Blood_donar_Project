import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper, Box, LinearProgress, Divider } from '@mui/material';
import { EmojiEvents } from '@mui/icons-material';
import axios from 'axios';

const Rewards = () => {
  const [rewards, setRewards] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/donors/rewards')
      .then(res => setRewards(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LinearProgress />;

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 4, textAlign: 'center' }}>
        <EmojiEvents sx={{ fontSize: 80, color: 'primary.main' }} />
        <Typography variant="h3">{rewards?.total || 500} Points</Typography>
        <Typography variant="h6" color="text.secondary">Total Reward Points</Typography>
        <Divider sx={{ my: 3 }} />
        <Typography variant="h5" gutterBottom>Recent Earnings</Typography>
        {rewards?.history?.map((item, idx) => (
          <Box key={idx} sx={{ display: 'flex', justifyContent: 'space-between', py: 1, borderBottom: '1px solid #eee' }}>
            <Typography>{item.type}</Typography>
            <Typography color="primary.main">+{item.points} pts</Typography>
          </Box>
        ))}
      </Paper>
    </Container>
  );
};

export default Rewards;
