import React, { useState, useEffect } from 'react';
import { Container, Typography, Grid, Card, CardContent, Box, LinearProgress, Paper, List, ListItem, ListItemText, Chip, Button } from '@mui/material';
import { Bloodtype, Inventory, Warning } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const BloodBankDashboard = () => {
  const navigate = useNavigate();
  const [inventory, setInventory] = useState([]);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get('http://localhost:5000/api/bloodbanks/inventory'),
      axios.get('http://localhost:5000/api/bloodbanks/requests')
    ]).then(([invRes, reqRes]) => {
      setInventory(invRes.data);
      setRequests(reqRes.data);
      setLoading(false);
    }).catch(console.error);
  }, []);

  if (loading) return <LinearProgress />;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>🏪 Blood Bank Dashboard</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Current Inventory</Typography>
            <Grid container spacing={2}>
              {inventory.map(item => (
                <Grid item xs={12} sm={6} md={3} key={item.bloodGroup}>
                  <Card sx={{ borderLeft: 6, borderColor: item.unitsAvailable < 20 ? 'warning.main' : 'success.main' }}>
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Bloodtype sx={{ fontSize: 40, color: 'primary.main' }} />
                      <Typography variant="h5">{item.bloodGroup}</Typography>
                      <Typography variant="h4" color={item.unitsAvailable < 20 ? 'warning.main' : 'success.main'}>{item.unitsAvailable}</Typography>
                      <Typography variant="caption">units available</Typography>
                      {item.unitsAvailable < 20 && <Chip size="small" label="Low Stock" color="warning" icon={<Warning />} sx={{ mt: 1 }} />}
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
            <Box mt={2} textAlign="center"><Button variant="contained" onClick={() => navigate('/bloodbank/inventory')}>Manage Inventory</Button></Box>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Recent Requests</Typography>
            <List>
              {requests.map(req => (
                <ListItem key={req.id} divider>
                  <ListItemText primary={req.hospitalName} secondary={`${req.unitsNeeded} units • ${req.urgencyLevel} • ${new Date(req.requestedAt).toLocaleDateString()}`} />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default BloodBankDashboard;
