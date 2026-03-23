import React from 'react';
import { Container, Typography, Button, Box, Grid, Card, CardContent, Paper } from '@mui/material';
import { Link } from 'react-router-dom';
import { Favorite, LocalHospital, Bloodtype, EmojiEvents, Speed, Map, PhoneAndroid, Security } from '@mui/icons-material';

const Home = () => {
  return (
    <Box>
      <Box sx={{ background: 'linear-gradient(135deg, #d32f2f 0%, #b71c1c 100%)', color: 'white', py: 8, mb: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.5rem' }, fontWeight: 800 }}>
                Save Lives with <Box component="span" sx={{ color: '#ffd700', display: 'block' }}>RedThread</Box>
              </Typography>
              <Typography variant="h5" sx={{ opacity: 0.9, mb: 4 }}>
                India's first AI-powered blood donation platform connecting donors with hospitals in real-time.
              </Typography>
              <Box sx={{ mt: 4 }}>
                <Button component={Link} to="/register" variant="contained" size="large" sx={{ mr: 2, bgcolor: 'white', color: '#d32f2f' }}>Join as Donor</Button>
                <Button component={Link} to="/register" variant="outlined" size="large" sx={{ color: 'white', borderColor: 'white' }}>Register Hospital</Button>
              </Box>
              <Box sx={{ mt: 4, display: 'flex', gap: 3 }}>
                <Box><Typography variant="h4">10K+</Typography><Typography variant="body2">Donors</Typography></Box>
                <Box><Typography variant="h4">500+</Typography><Typography variant="body2">Hospitals</Typography></Box>
                <Box><Typography variant="h4">5K+</Typography><Typography variant="body2">Lives Saved</Typography></Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box textAlign="center"><Favorite sx={{ fontSize: 200, opacity: 0.2 }} /></Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Container maxWidth="lg" sx={{ mb: 8 }}>
        <Typography variant="h2" align="center" gutterBottom>How RedThread Works</Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Card sx={{ textAlign: 'center', p: 3 }}>
              <Bloodtype sx={{ fontSize: 60, color: 'primary.main' }} />
              <Typography variant="h5">1. Register</Typography>
              <Typography color="text.secondary">Sign up as donor, hospital, or blood bank.</Typography>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ textAlign: 'center', p: 3 }}>
              <LocalHospital sx={{ fontSize: 60, color: 'primary.main' }} />
              <Typography variant="h5">2. Request</Typography>
              <Typography color="text.secondary">Hospitals create emergency requests. AI finds matching donors.</Typography>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card sx={{ textAlign: 'center', p: 3 }}>
              <EmojiEvents sx={{ fontSize: 60, color: 'primary.main' }} />
              <Typography variant="h5">3. Save & Earn</Typography>
              <Typography color="text.secondary">Donors respond, save lives, and earn reward points.</Typography>
            </Card>
          </Grid>
        </Grid>
      </Container>
      <Box sx={{ bgcolor: '#f5f5f5', py: 8 }}>
        <Container maxWidth="lg">
          <Typography variant="h2" align="center" gutterBottom>Powered by Advanced Technology</Typography>
          <Grid container spacing={4} sx={{ mt: 2 }}>
            <Grid item xs={12} md={3}><Paper sx={{ p: 3, textAlign: 'center' }}><Speed sx={{ fontSize: 40, color: 'primary.main' }} /><Typography variant="h6">AI Matching</Typography></Paper></Grid>
            <Grid item xs={12} md={3}><Paper sx={{ p: 3, textAlign: 'center' }}><Map sx={{ fontSize: 40, color: 'primary.main' }} /><Typography variant="h6">Live Tracking</Typography></Paper></Grid>
            <Grid item xs={12} md={3}><Paper sx={{ p: 3, textAlign: 'center' }}><PhoneAndroid sx={{ fontSize: 40, color: 'primary.main' }} /><Typography variant="h6">AI Calls</Typography></Paper></Grid>
            <Grid item xs={12} md={3}><Paper sx={{ p: 3, textAlign: 'center' }}><Security sx={{ fontSize: 40, color: 'primary.main' }} /><Typography variant="h6">Blockchain</Typography></Paper></Grid>
          </Grid>
        </Container>
      </Box>
      <Box sx={{ py: 8, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h3" gutterBottom>Ready to Make a Difference?</Typography>
          <Button component={Link} to="/register" variant="contained" size="large" sx={{ px: 6, py: 2 }}>Get Started Now</Button>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
