import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper, Grid, Card, CardContent, TextField, Button, Box, LinearProgress, Chip, Alert } from '@mui/material';
import { Bloodtype, Update, Warning } from '@mui/icons-material';
import axios from 'axios';

const Inventory = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api/bloodbanks/inventory')
      .then(res => setInventory(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleUpdate = async (bloodGroup, newUnits) => {
    setUpdating(true);
    try {
      await axios.put('http://localhost:5000/api/bloodbanks/inventory', { bloodGroup, units: newUnits });
      setMessage(`✅ ${bloodGroup} updated`);
      const res = await axios.get('http://localhost:5000/api/bloodbanks/inventory');
      setInventory(res.data);
    } catch {
      setMessage('❌ Update failed');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <LinearProgress />;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>📦 Inventory Management</Typography>
      {message && <Alert severity={message.includes('✅') ? 'success' : 'error'} sx={{ mb: 2 }}>{message}</Alert>}
      <Grid container spacing={3}>
        {inventory.map(item => (
          <Grid item xs={12} sm={6} md={3} key={item.bloodGroup}>
            <Card sx={{ borderLeft: 6, borderColor: item.unitsAvailable < 20 ? 'warning.main' : 'success.main' }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between"><Typography variant="h5">{item.bloodGroup}</Typography>{item.unitsAvailable < 20 && <Chip icon={<Warning />} label="Low" size="small" color="warning" />}</Box>
                <Typography variant="h2" color="primary.main" align="center">{item.unitsAvailable}</Typography>
                <Typography variant="caption" display="block" align="center" gutterBottom>units available</Typography>
                <Typography variant="caption" display="block" align="center" sx={{ mb: 2 }}>Last updated: {new Date(item.lastUpdated).toLocaleString()}</Typography>
                <Box display="flex" gap={1}>
                  <TextField type="number" size="small" defaultValue={item.unitsAvailable} inputProps={{ min: 0 }} id={`units-${item.bloodGroup}`} sx={{ width: 100 }} />
                  <Button variant="contained" size="small" onClick={() => { const input = document.getElementById(`units-${item.bloodGroup}`); handleUpdate(item.bloodGroup, parseInt(input.value)); }} disabled={updating}><Update /></Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Inventory;
