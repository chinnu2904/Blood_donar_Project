import React, { useState, useEffect } from 'react';
import { Container, Typography, Grid, Card, CardContent, Button, Box, Chip, LinearProgress, Paper, List, ListItem, ListItemText, ListItemAvatar, Avatar } from '@mui/material';
import { Add, Bloodtype, CheckCircle, Cancel, Pending } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const HospitalDashboard = () => {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get('http://localhost:5000/api/hospitals/requests'),
      axios.get('http://localhost:5000/api/hospitals/nearby-donors')
    ]).then(([reqRes, donorsRes]) => {
      setRequests(reqRes.data);
      setDonors(donorsRes.data);
      setLoading(false);
    }).catch(console.error);
  }, []);

  if (loading) return <LinearProgress />;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4">🏥 Hospital Dashboard</Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => navigate('/hospital/create-request')}>New Request</Button>
      </Box>
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Typography variant="h6">Active Requests</Typography>
          {requests.map(req => (
            <Card key={req.id} sx={{ mb: 2 }}>
              <CardContent>
                <Box display="flex" justifyContent="space-between"><Typography variant="h6">{req.requestNumber}</Typography><Chip label={req.urgencyLevel} color={req.urgencyLevel === 'Critical' ? 'error' : req.urgencyLevel === 'Urgent' ? 'warning' : 'default'} /></Box>
                <Grid container spacing={2} sx={{ my: 1 }}>
                  <Grid item xs={3}><Typography variant="body2" color="text.secondary">Blood Type</Typography><Typography variant="h6">{req.bloodGroup}</Typography></Grid>
                  <Grid item xs={3}><Typography variant="body2" color="text.secondary">Needed</Typography><Typography variant="h6">{req.quantityNeeded} units</Typography></Grid>
                  <Grid item xs={3}><Typography variant="body2" color="text.secondary">Fulfilled</Typography><Typography variant="h6">{req.quantityFulfilled || 0} units</Typography></Grid>
                  <Grid item xs={3}><Typography variant="body2" color="text.secondary">Responses</Typography><Box display="flex" gap={1}><Chip size="small" icon={<CheckCircle />} label={req.responses?.accepted?.length || 0} color="success" /><Chip size="small" icon={<Pending />} label={req.responses?.pending?.length || 0} color="warning" /><Chip size="small" icon={<Cancel />} label={req.responses?.rejected?.length || 0} color="error" /></Box></Grid>
                </Grid>
                <Button variant="outlined" size="small" onClick={() => navigate(`/hospital/request/${req.id}`)}>View Details</Button>
              </CardContent>
            </Card>
          ))}
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6">Nearby Donors</Typography>
            <List>
              {donors.map(d => (
                <ListItem key={d.id} divider>
                  <ListItemAvatar><Avatar sx={{ bgcolor: 'primary.main' }}><Bloodtype /></Avatar></ListItemAvatar>
                  <ListItemText primary={d.name} secondary={`${d.bloodGroup} • ${d.distance} km • ETA ${d.eta} min`} />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default HospitalDashboard;
