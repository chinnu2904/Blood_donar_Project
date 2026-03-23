import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, Button, LinearProgress } from '@mui/material';
import { Visibility } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Requests = () => {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/admin/requests')
      .then(res => setRequests(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LinearProgress />;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4">📋 Blood Requests</Typography>
      <TableContainer component={Paper}>
        <Table>
          <TableHead><TableRow sx={{ bgcolor: 'primary.main' }}><TableCell sx={{ color: 'white' }}>Request #</TableCell><TableCell sx={{ color: 'white' }}>Hospital</TableCell><TableCell sx={{ color: 'white' }}>Blood Group</TableCell><TableCell sx={{ color: 'white' }}>Units</TableCell><TableCell sx={{ color: 'white' }}>Urgency</TableCell><TableCell sx={{ color: 'white' }}>Status</TableCell><TableCell sx={{ color: 'white' }}>Actions</TableCell></TableRow></TableHead>
          <TableBody>
            {requests.map(req => (
              <TableRow key={req.id}>
                <TableCell>{req.requestNumber}</TableCell><TableCell>{req.hospitalName}</TableCell><TableCell><Chip label={req.bloodGroup} color="primary" size="small" /></TableCell><TableCell>{req.units}</TableCell><TableCell><Chip label={req.urgency} color={req.urgency === 'Critical' ? 'error' : req.urgency === 'Urgent' ? 'warning' : 'default'} size="small" /></TableCell><TableCell><Chip label={req.status} color={req.status === 'active' ? 'success' : req.status === 'pending' ? 'warning' : 'info'} size="small" /></TableCell><TableCell><Button size="small" startIcon={<Visibility />} onClick={() => navigate(`/hospital/request/${req.id}`)}>View</Button></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default Requests;
