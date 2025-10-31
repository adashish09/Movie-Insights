import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Card,
  CardContent,
  Fade,
  Button,
  Collapse,
  Divider
} from '@mui/material';
import PredictionForm from '../components/PredictionForm';
import MovieIcon from '@mui/icons-material/Movie';
import BarChartIcon from '@mui/icons-material/BarChart';
import StarIcon from '@mui/icons-material/Star';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

const Prediction = () => {
  const [showMore, setShowMore] = useState(false);

  const features = [
    {
      icon: <MovieIcon sx={{ fontSize: 40, color: '#6EE7B7' }} />,
      title: 'Smart Analysis',
      description: 'Our AI analyzes multiple factors including genre, cast, and budget',
      details: 'Using advanced machine learning algorithms trained on thousands of movies'
    },
    {
      icon: <BarChartIcon sx={{ fontSize: 40, color: '#3B82F6' }} />,
      title: 'Accurate Results',
      description: 'Predictions based on extensive historical movie data',
      details: 'Constantly updated with latest movie releases and ratings'
    },
    {
      icon: <StarIcon sx={{ fontSize: 40, color: '#8B5CF6' }} />,
      title: 'Instant Insights',
      description: 'Get immediate predictions with confidence scores',
      details: 'Advanced algorithms process multiple data points in real-time'
    }
  ];

  return (
    <Box sx={{ 
      minHeight: '90vh',
      bgcolor: 'background.default',
      position: 'relative',
      overflow: 'hidden'
    }}>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Header Section */}
        <Box sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          mb: 6 
        }}>
          <Fade in={true} timeout={1000}>
            <Typography 
              variant="h3" 
              sx={{ 
                mb: 2,
                fontWeight: 800,
                background: 'linear-gradient(90deg,#6EE7B7 0%,#3B82F6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '-0.5px',
                textAlign: 'center'
              }}
            >
              🎬 Predict Your Movie's Success
            </Typography>
          </Fade>
          <Fade in={true} timeout={1500}>
            <Typography 
              variant="h6" 
              sx={{ 
                color: 'text.secondary',
                maxWidth: '600px',
                textAlign: 'center'
              }}
            >
              Leverage AI-powered analytics to forecast movie ratings with impressive accuracy
            </Typography>
          </Fade>
        </Box>

        {/* Main Content */}
        <Box sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', md: 'row' },
          gap: 4
        }}>
          {/* Form Section */}
          <Box sx={{ flex: '1 1 65%' }}>
            <Fade in={true} timeout={1000}>
              <Paper elevation={0} sx={{ p: 4, borderRadius: 4, border: theme => `1px solid ${theme.palette.divider}` }}>
                <PredictionForm />
              </Paper>
            </Fade>
          </Box>

          {/* Features Section */}
          <Box sx={{ 
            flex: '1 1 35%',
            display: 'flex',
            flexDirection: 'column',
            gap: 2
          }}>
            {features.map((feature, index) => (
              <Fade in={true} timeout={1000 + (index * 500)} key={index}>
                <Card sx={{ border: theme => `1px solid ${theme.palette.divider}`, transition: 'all 0.3s ease', '&:hover': { transform: 'translateY(-4px)', boxShadow: 3 } }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      {feature.icon}
                      <Typography variant="h6" sx={{ ml: 2, fontWeight: 600 }}>
                        {feature.title}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                    <Collapse in={showMore}>
                      <Typography 
                        variant="body2" 
                        color="primary.light" 
                        sx={{ mt: 1, fontSize: '0.8rem' }}
                      >
                        {feature.details}
                      </Typography>
                    </Collapse>
                  </CardContent>
                </Card>
              </Fade>
            ))}

            <Fade in={true} timeout={2500}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Button
                  variant="text"
                  onClick={() => setShowMore(!showMore)}
                  endIcon={
                    <KeyboardArrowDownIcon 
                      sx={{ 
                        transform: showMore ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.3s'
                      }} 
                    />
                  }
                >
                  {showMore ? 'Show Less' : 'Learn More'}
                </Button>

                <Paper sx={{ p: 3, border: theme => `1px solid ${theme.palette.divider}`, borderRadius: 3 }}>
                  <Typography variant="subtitle1" sx={{ mb: 2, color: '#3B82F6', fontWeight: 600 }}>
                    💡 Pro Tips
                  </Typography>
                  <Divider sx={{ mb: 2, borderColor: 'rgba(59,130,246,0.2)' }} />
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    For best results, provide as much detail as possible. Key factors include:
                    <Box component="ul" sx={{ mt: 1, pl: 2 }}>
                      <li>Accurate budget figures</li>
                      <li>Complete cast information</li>
                      <li>Specific genre selection</li>
                    </Box>
                  </Typography>
                </Paper>
              </Box>
            </Fade>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Prediction;