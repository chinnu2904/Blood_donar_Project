import React from 'react';
import { Container, Typography, Paper, Grid, Card, CardContent } from '@mui/material';

const About = () => {
  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Paper sx={{ p: 6, mb: 4, background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', textAlign: 'center' }}>
        <Typography variant="h2" gutterBottom>About RedThread</Typography>
        <Typography variant="h5">We're on a mission to eliminate blood shortage deaths by connecting donors with hospitals in real-time.</Typography>
      </Paper>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card><CardContent><Typography variant="h4" color="primary.main">Our Mission</Typography><Typography variant="body1">Every day, thousands of patients die due to blood unavailability. RedThread uses technology to bridge the gap between blood donors and those in need.</Typography></CardContent></Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card><CardContent><Typography variant="h4" color="primary.main">Our Vision</Typography><Typography variant="body1">A world where no one dies waiting for blood.</Typography></CardContent></Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default About;
