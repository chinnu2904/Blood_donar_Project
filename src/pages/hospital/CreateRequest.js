import React, { useState } from 'react';
import { Container, Paper, Typography, TextField, Button, Box, FormControl, InputLabel, Select, MenuItem, Grid, Alert } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const CreateRequest = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    bloodGroup: 'O+', quantityNeeded: 1, urgencyLevel: 'Normal',
    patientName: '', patientAge: '', patientGender: 'male',
    requiredBy: '', doctorName: '', hospitalWard: '', medicalCondition: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axios.post('http://localhost:5000/api/hospitals/create-request', formData);
      alert('Request created!');
      navigate('/hospital');
    } catch (err) {
      setError('Failed to create request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>Create Blood Request</Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}><FormControl fullWidth><InputLabel>Blood Group</InputLabel><Select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} required>{['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(g => <MenuItem key={g} value={g}>{g}</MenuItem>)}</Select></FormControl></Grid>
            <Grid item xs={12} md={6}><TextField fullWidth type="number" label="Quantity (units)" name="quantityNeeded" value={formData.quantityNeeded} onChange={handleChange} required /></Grid>
            <Grid item xs={12} md={6}><FormControl fullWidth><InputLabel>Urgency</InputLabel><Select name="urgencyLevel" value={formData.urgencyLevel} onChange={handleChange} required><MenuItem value="Normal">Normal</MenuItem><MenuItem value="Urgent">Urgent</MenuItem><MenuItem value="Critical">Critical</MenuItem></Select></FormControl></Grid>
            <Grid item xs={12} md={6}><TextField fullWidth type="datetime-local" label="Required By" name="requiredBy" value={formData.requiredBy} onChange={handleChange} InputLabelProps={{ shrink: true }} required /></Grid>
            <Grid item xs={12}><Typography variant="h6">Patient Information</Typography></Grid>
            <Grid item xs={12} md={6}><TextField fullWidth label="Patient Name" name="patientName" value={formData.patientName} onChange={handleChange} required /></Grid>
            <Grid item xs={12} md={3}><TextField fullWidth type="number" label="Age" name="patientAge" value={formData.patientAge} onChange={handleChange} required /></Grid>
            <Grid item xs={12} md={3}><FormControl fullWidth><InputLabel>Gender</InputLabel><Select name="patientGender" value={formData.patientGender} onChange={handleChange} required><MenuItem value="male">Male</MenuItem><MenuItem value="female">Female</MenuItem><MenuItem value="other">Other</MenuItem></Select></FormControl></Grid>
            <Grid item xs={12}><TextField fullWidth multiline rows={2} label="Medical Condition" name="medicalCondition" value={formData.medicalCondition} onChange={handleChange} /></Grid>
            <Grid item xs={12}><Typography variant="h6">Hospital Information</Typography></Grid>
            <Grid item xs={12} md={6}><TextField fullWidth label="Doctor Name" name="doctorName" value={formData.doctorName} onChange={handleChange} /></Grid>
            <Grid item xs={12} md={6}><TextField fullWidth label="Hospital Ward" name="hospitalWard" value={formData.hospitalWard} onChange={handleChange} /></Grid>
            <Grid item xs={12}><Box display="flex" justifyContent="flex-end" gap={2}><Button variant="outlined" onClick={() => navigate('/hospital')}>Cancel</Button><Button type="submit" variant="contained" disabled={loading}>{loading ? 'Creating...' : 'Create Request'}</Button></Box></Grid>
          </Grid>
        </form>
      </Paper>
    </Container>
  );
};

export default CreateRequest;
