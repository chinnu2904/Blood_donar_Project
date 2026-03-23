import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <AppBar position="static" sx={{ background: 'linear-gradient(135deg, #d32f2f 0%, #b71c1c 100%)' }}>
      <Toolbar>
        <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, color: 'white', textDecoration: 'none', fontWeight: 800 }}>
          REDTHREAD
        </Typography>
        <Button color="inherit" component={Link} to="/" sx={{ color: 'white' }}>Home</Button>
        <Button color="inherit" component={Link} to="/about" sx={{ color: 'white' }}>About</Button>
        <Button color="inherit" component={Link} to="/login" sx={{ color: 'white' }}>Login</Button>
        <Button color="inherit" component={Link} to="/register" sx={{ color: 'white' }}>Register</Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
