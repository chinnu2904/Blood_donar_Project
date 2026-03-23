import React, { useState, useEffect } from 'react';
import { Container, Typography, Grid, Card, CardContent, Box, LinearProgress, Paper, Button } from '@mui/material';
import { People, LocalHospital, Bloodtype, Assignment, CheckCircle, Pending, Warning } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/admin/stats')
      .then(res => setStats(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LinearProgress />;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>👑 Admin Dashboard</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={3}><Card><CardContent sx={{ textAlign: 'center' }}><People sx={{ fontSize: 40, color: 'primary.main' }} /><Typography variant="h4">{stats?.totalUsers || 0}</Typography><Typography variant="body2">Total Users</Typography></CardContent></Card></Grid>
        <Grid item xs={12} md={3}><Card><CardContent sx={{ textAlign: 'center' }}><LocalHospital sx={{ fontSize: 40, color: 'primary.main' }} /><Typography variant="h4">{stats?.totalHospitals || 0}</Typography><Typography variant="body2">Hospitals</Typography></CardContent></Card></Grid>
        <Grid item xs={12} md={3}><Card><CardContent sx={{ textAlign: 'center' }}><Bloodtype sx={{ fontSize: 40, color: 'primary.main' }} /><Typography variant="h4">{stats?.totalDonors || 0}</Typography><Typography variant="body2">Donors</Typography></CardContent></Card></Grid>
        <Grid item xs={12} md={3}><Card><CardContent sx={{ textAlign: 'center' }}><Assignment sx={{ fontSize: 40, color: 'primary.main' }} /><Typography variant="h4">{stats?.totalRequests || 0}</Typography><Typography variant="body2">Requests</Typography></CardContent></Card></Grid>
        <Grid item xs={12} md={4}><Paper sx={{ p: 2 }}><Typography variant="h6"><CheckCircle sx={{ mr: 1, color: 'success.main' }} />Approvals</Typography><Box display="flex" justifyContent="space-around" mt={2}><Box textAlign="center"><Typography variant="h4" color="warning.main">{stats?.pendingApprovals || 0}</Typography><Typography variant="body2">Pending</Typography></Box><Box textAlign="center"><Typography variant="h4" color="success.main">{stats?.activeRequests || 0}</Typography><Typography variant="body2">Active Requests</Typography></Box></Box><Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={() => navigate('/admin/approvals')}>View Approvals</Button></Paper></Grid>
        <Grid item xs={12} md={4}><Paper sx={{ p: 2 }}><Typography variant="h6"><Warning sx={{ mr: 1, color: 'warning.main' }} />System Health</Typography><Box display="flex" justifyContent="space-around" mt={2}><Box textAlign="center"><Typography variant="h4" color="success.main">{stats?.successRate || '94%'}</Typography><Typography variant="body2">Success Rate</Typography></Box><Box textAlign="center"><Typography variant="h4" color="primary.main">{stats?.todayRequests || 0}</Typography><Typography variant="body2">Today's Requests</Typography></Box></Box><Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={() => navigate('/admin/requests')}>View Requests</Button></Paper></Grid>
        <Grid item xs={12} md={4}><Paper sx={{ p: 2 }}><Typography variant="h6">Quick Actions</Typography><Box display="flex" flexDirection="column" gap={1} mt={2}><Button variant="contained" fullWidth>View All Users</Button><Button variant="outlined" fullWidth>System Logs</Button><Button variant="outlined" fullWidth>Blockchain Ledger</Button></Box></Paper></Grid>
      </Grid>
    </Container>
  );
};

export default AdminDashboard;
