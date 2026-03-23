import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper, Grid, Box, Chip, Button, LinearProgress, Divider, List, ListItem, ListItemText, ListItemAvatar, Avatar, Card, CardContent } from '@mui/material';
import { Phone, CheckCircle, Cancel, Pending, Person } from '@mui/icons-material';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const RequestDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/hospitals/request/${id}`)
      .then(res => setRequest(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LinearProgress />;
  if (!request) return <Container><Typography>Request not found</Typography></Container>;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box display="flex" justifyContent="space-between"><Box><Typography variant="h4">Request #{request.requestNumber}</Typography><Box display="flex" gap={1} mt={1}><Chip label={request.urgencyLevel} color={request.urgencyLevel === 'Critical' ? 'error' : request.urgencyLevel === 'Urgent' ? 'warning' : 'default'} /><Chip label={request.status} color={request.status === 'active' ? 'success' : 'default'} /></Box></Box><Button variant="contained" onClick={() => navigate('/hospital')}>Back</Button></Box>
      </Paper>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}><Card><CardContent><Typography variant="h6">Request Details</Typography><Divider /><Box mt={2}><Typography variant="body2">Blood Group</Typography><Typography variant="h5" color="primary.main">{request.bloodGroup}</Typography></Box><Box mt={2}><Typography variant="body2">Quantity</Typography><Typography variant="h6">{request.quantityNeeded} units</Typography></Box><Box mt={2}><Typography variant="body2">Fulfilled</Typography><Typography variant="h6" color="success.main">{request.quantityFulfilled || 0} units</Typography></Box></CardContent></Card></Grid>
        <Grid item xs={12} md={4}><Card><CardContent><Typography variant="h6">Patient Information</Typography><Divider /><Box mt={2}><Typography variant="body2">Name</Typography><Typography>{request.patientName || 'Not specified'}</Typography></Box><Box mt={2}><Typography variant="body2">Age/Gender</Typography><Typography>{request.patientAge || '?'} / {request.patientGender || 'N/A'}</Typography></Box><Box mt={2}><Typography variant="body2">Medical Condition</Typography><Typography>{request.medicalCondition || 'Emergency'}</Typography></Box></CardContent></Card></Grid>
        <Grid item xs={12} md={4}><Card><CardContent><Typography variant="h6">Response Status</Typography><Divider /><Grid container spacing={2} mt={1}><Grid item xs={4}><Box textAlign="center"><CheckCircle sx={{ fontSize: 40, color: 'success.main' }} /><Typography variant="h6">{request.responses?.accepted?.length || 0}</Typography><Typography variant="caption">Accepted</Typography></Box></Grid><Grid item xs={4}><Box textAlign="center"><Pending sx={{ fontSize: 40, color: 'warning.main' }} /><Typography variant="h6">{request.responses?.pending?.length || 0}</Typography><Typography variant="caption">Pending</Typography></Box></Grid><Grid item xs={4}><Box textAlign="center"><Cancel sx={{ fontSize: 40, color: 'error.main' }} /><Typography variant="h6">{request.responses?.rejected?.length || 0}</Typography><Typography variant="caption">Rejected</Typography></Box></Grid></Grid></CardContent></Card></Grid>
        <Grid item xs={12}><Card><CardContent><Typography variant="h6">Accepted Donors</Typography><Divider /><List>{request.responses?.accepted?.map((d, i) => (<ListItem key={i} divider><ListItemAvatar><Avatar sx={{ bgcolor: 'success.main' }}><Person /></Avatar></ListItemAvatar><ListItemText primary={d.donorName} secondary={`${d.bloodGroup} • Distance: ${d.distance} km • ETA: ${d.eta} min`} /><Button variant="outlined" size="small" startIcon={<Phone />}>Contact</Button></ListItem>))}</List></CardContent></Card></Grid>
      </Grid>
    </Container>
  );
};

export default RequestDetails;
