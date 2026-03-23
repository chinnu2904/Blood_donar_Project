import React, { useState, useEffect } from 'react';
import { Container, Typography, Paper, Tabs, Tab, Box, List, ListItem, ListItemText, ListItemAvatar, Avatar, Button, LinearProgress, Alert } from '@mui/material';
import { CheckCircle, Cancel, Person, LocalHospital, Bloodtype } from '@mui/icons-material';
import axios from 'axios';

const Approvals = () => {
  const [tab, setTab] = useState(0);
  const [approvals, setApprovals] = useState(null);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api/admin/approvals')
      .then(res => setApprovals(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleApprove = async (type, id) => {
    try {
      await axios.post(`http://localhost:5000/api/admin/approve/${type}/${id}`);
      setMsg(`✅ ${type} approved`);
      const res = await axios.get('http://localhost:5000/api/admin/approvals');
      setApprovals(res.data);
    } catch {
      setMsg('❌ Failed');
    }
  };

  const handleReject = async (type, id) => {
    try {
      await axios.post(`http://localhost:5000/api/admin/reject/${type}/${id}`);
      setMsg(`✅ ${type} rejected`);
      const res = await axios.get('http://localhost:5000/api/admin/approvals');
      setApprovals(res.data);
    } catch {
      setMsg('❌ Failed');
    }
  };

  if (loading) return <LinearProgress />;

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4">✅ Pending Approvals</Typography>
      {msg && <Alert severity={msg.includes('✅') ? 'success' : 'error'} sx={{ my: 2 }}>{msg}</Alert>}
      <Paper sx={{ mb: 2 }}><Tabs value={tab} onChange={(e, v) => setTab(v)}><Tab label="Donors" /><Tab label="Hospitals" /><Tab label="Blood Banks" /></Tabs></Paper>
      {tab === 0 && <Paper><List>{approvals?.donors?.map(d => (<ListItem key={d.id} divider><ListItemAvatar><Avatar><Person /></Avatar></ListItemAvatar><ListItemText primary={d.name} secondary={`${d.email} • ${d.bloodGroup || 'N/A'}`} /><Box><Button variant="contained" color="success" size="small" onClick={() => handleApprove('donor', d.id)} startIcon={<CheckCircle />}>Approve</Button><Button variant="outlined" color="error" size="small" sx={{ ml: 1 }} onClick={() => handleReject('donor', d.id)} startIcon={<Cancel />}>Reject</Button></Box></ListItem>))}</List></Paper>}
      {tab === 1 && <Paper><List>{approvals?.hospitals?.map(h => (<ListItem key={h.id} divider><ListItemAvatar><Avatar><LocalHospital /></Avatar></ListItemAvatar><ListItemText primary={h.name} secondary={`${h.email} • License: ${h.licenseNumber}`} /><Box><Button variant="contained" color="success" size="small" onClick={() => handleApprove('hospital', h.id)}>Approve</Button><Button variant="outlined" color="error" size="small" sx={{ ml: 1 }} onClick={() => handleReject('hospital', h.id)}>Reject</Button></Box></ListItem>))}</List></Paper>}
      {tab === 2 && <Paper><List>{approvals?.bloodBanks?.map(b => (<ListItem key={b.id} divider><ListItemAvatar><Avatar><Bloodtype /></Avatar></ListItemAvatar><ListItemText primary={b.name} secondary={`${b.email} • License: ${b.licenseNumber}`} /><Box><Button variant="contained" color="success" size="small" onClick={() => handleApprove('bloodbank', b.id)}>Approve</Button><Button variant="outlined" color="error" size="small" sx={{ ml: 1 }} onClick={() => handleReject('bloodbank', b.id)}>Reject</Button></Box></ListItem>))}</List></Paper>}
    </Container>
  );
};

export default Approvals;
