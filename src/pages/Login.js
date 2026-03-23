import React, { useState } from 'react';
import { Container, Paper, Typography, TextField, Button, Box, Alert, InputAdornment, IconButton } from '@mui/material';
import { Email, Lock, Visibility, VisibilityOff } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const result = await login(formData.email, formData.password);
    if (!result.success) setError(result.error);
    setLoading(false);
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      
      <Container maxWidth="xs">
        <Paper sx={{ p: 4, borderRadius: 4, backdropFilter: 'blur(10px)', bgcolor: 'rgba(255,255,255,0.95)' }}>
          <Typography variant="h4" align="center" sx={{ fontWeight: 800, color: 'primary.main' }}>Welcome Back</Typography>
          {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
          <form onSubmit={handleSubmit}>
            <TextField fullWidth label="Email" margin="normal" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} InputProps={{ startAdornment: <InputAdornment position="start"><Email color="primary" /></InputAdornment> }} required />
            <TextField fullWidth label="Password" type={showPassword ? 'text' : 'password'} margin="normal" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} InputProps={{ startAdornment: <InputAdornment position="start"><Lock color="primary" /></InputAdornment>, endAdornment: <InputAdornment position="end"><IconButton onClick={() => setShowPassword(!showPassword)} edge="end">{showPassword ? <VisibilityOff /> : <Visibility />}</IconButton></InputAdornment> }} required />
            <Button type="submit" fullWidth variant="contained" size="large" disabled={loading} sx={{ mt: 3 }}>{loading ? 'Signing in...' : 'Sign In'}</Button>
            <Box sx={{ mt: 2, textAlign: 'center' }}><Link to="/register" style={{ color: '#d32f2f' }}>Don't have an account? Sign Up</Link></Box>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;


