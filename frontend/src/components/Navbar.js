import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';

const Navbar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard' },
    { path: '/movies', label: 'Movies' },
    { path: '/analytics', label: 'Analytics' },
    { path: '/prediction', label: 'Prediction' }
  ];

  return (
    <AppBar 
      position="static" 
      color="default"
      elevation={0}
      sx={{ 
        backgroundColor: 'background.paper',
        borderBottom: theme => `1px solid ${theme.palette.divider}`
      }}
    >
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700, color: 'text.primary' }}>
          Movie Insights
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          {navItems.map(({ path, label }) => (
            <Button
              key={path}
              component={Link}
              to={path}
              sx={{
                color: 'text.primary',
                textTransform: 'none',
                borderRadius: 2,
                px: 2,
                backgroundColor: theme => (location.pathname === path ? theme.palette.action.hover : 'transparent')
              }}
            >
              {label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;