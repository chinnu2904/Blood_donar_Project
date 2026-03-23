import React, { useState } from 'react';
import { Container, Paper, Typography, TextField, Button, Box, Stepper, Step, StepLabel, FormControl, InputLabel, Select, MenuItem, Alert } from '@mui/material';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const steps = ['Account Type', 'Personal Info', 'Verification'];

const Register = () => {
  const { register } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [role, setRole] = useState('donor');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '', password: '', fullName: '', phone: '',
    bloodGroup: 'O+', dateOfBirth: '', gender: 'male',
    hospitalName: '', licenseNumber: '', address: '', bankName: ''
  });

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    const result = await register({ ...formData, role });
    if (!result.success) setError(result.error);
    setLoading(false);
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <Box sx={{ mt: 2 }}>
            <FormControl fullWidth><InputLabel>Register as</InputLabel><Select value={role} onChange={(e) => setRole(e.target.value)}><MenuItem value="donor">Blood Donor</MenuItem><MenuItem value="hospital">Hospital</MenuItem><MenuItem value="bloodbank">Blood Bank</MenuItem></Select></FormControl>
            <TextField fullWidth label="Full Name" name="fullName" margin="normal" value={formData.fullName} onChange={handleChange} required />
            <TextField fullWidth label="Email" name="email" type="email" margin="normal" value={formData.email} onChange={handleChange} required />
            <TextField fullWidth label="Phone" name="phone" margin="normal" value={formData.phone} onChange={handleChange} required />
            <TextField fullWidth label="Password" name="password" type="password" margin="normal" value={formData.password} onChange={handleChange} required />
          </Box>
        );
      case 1:
        if (role === 'donor') {
          return (
            <Box sx={{ mt: 2 }}>
              <FormControl fullWidth sx={{ mb: 2 }}><InputLabel>Blood Group</InputLabel><Select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange}>{['A+','A-','B+','B-','AB+','AB-','O+','O-'].map(g => <MenuItem key={g} value={g}>{g}</MenuItem>)}</Select></FormControl>
              <TextField fullWidth label="Date of Birth" name="dateOfBirth" type="date" InputLabelProps={{ shrink: true }} margin="normal" value={formData.dateOfBirth} onChange={handleChange} required />
              <FormControl fullWidth sx={{ mt: 2 }}><InputLabel>Gender</InputLabel><Select name="gender" value={formData.gender} onChange={handleChange}><MenuItem value="male">Male</MenuItem><MenuItem value="female">Female</MenuItem><MenuItem value="other">Other</MenuItem></Select></FormControl>
            </Box>
          );
        } else if (role === 'hospital') {
          return (
            <Box sx={{ mt: 2 }}>
              <TextField fullWidth label="Hospital Name" name="hospitalName" margin="normal" value={formData.hospitalName} onChange={handleChange} required />
              <TextField fullWidth label="License Number" name="licenseNumber" margin="normal" value={formData.licenseNumber} onChange={handleChange} required />
              <TextField fullWidth label="Address" name="address" multiline rows={2} margin="normal" value={formData.address} onChange={handleChange} required />
            </Box>
          );
        } else {
          return (
            <Box sx={{ mt: 2 }}>
              <TextField fullWidth label="Blood Bank Name" name="bankName" margin="normal" value={formData.bankName} onChange={handleChange} required />
              <TextField fullWidth label="License Number" name="licenseNumber" margin="normal" value={formData.licenseNumber} onChange={handleChange} required />
              <TextField fullWidth label="Address" name="address" multiline rows={2} margin="normal" value={formData.address} onChange={handleChange} required />
            </Box>
          );
        }
      case 2:
        return (
          <Box sx={{ mt: 2 }}>
            <Typography variant="body1">Please verify your identity:</Typography>
            <FormControl fullWidth sx={{ mb: 2, mt: 2 }}><InputLabel>ID Type</InputLabel><Select defaultValue="aadhar"><MenuItem value="aadhar">Aadhar Card</MenuItem><MenuItem value="pan">PAN Card</MenuItem><MenuItem value="passport">Passport</MenuItem><MenuItem value="driving">Driving License</MenuItem></Select></FormControl>
            <TextField fullWidth label="ID Number" name="idNumber" margin="normal" />
          </Box>
        );
      default: return null;
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      
      <Container maxWidth="sm">
        <Paper sx={{ p: 4, borderRadius: 4, backdropFilter: 'blur(10px)', bgcolor: 'rgba(255,255,255,0.95)' }}>
          <Typography variant="h4" align="center" sx={{ fontWeight: 800, color: 'primary.main' }}>Create Account</Typography>
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>{steps.map(label => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}</Stepper>
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {getStepContent(activeStep)}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3 }}>
            <Button disabled={activeStep === 0} onClick={handleBack}>Back</Button>
            {activeStep === steps.length - 1 ? <Button variant="contained" onClick={handleSubmit} disabled={loading}>{loading ? 'Creating...' : 'Register'}</Button> : <Button variant="contained" onClick={handleNext}>Next</Button>}
          </Box>
          <Box sx={{ mt: 2, textAlign: 'center' }}><Link to="/login" style={{ color: '#d32f2f' }}>Already have an account? Sign In</Link></Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Register;


