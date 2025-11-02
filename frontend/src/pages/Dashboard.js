import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Card,
  CardContent,
  CardActions,
  Paper,
  CircularProgress
} from '@mui/material';
import BarChartIcon from '@mui/icons-material/BarChart';
import MovieIcon from '@mui/icons-material/Movie';
import PsychologyIcon from '@mui/icons-material/Psychology';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import InsightsIcon from '@mui/icons-material/Insights';
import BoltIcon from '@mui/icons-material/Bolt';
import movieApi from '../api/movieApi';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await movieApi.getAnalytics();
        setStats(response.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const features = [
    {
      title: 'Analytics',
      icon: <BarChartIcon sx={{ fontSize: 40, color: '#6EE7B7' }} />,
      description: 'Dive deep into movie trends, ratings distribution, and genre analysis.',
      action: () => navigate('/analytics'),
      buttonText: 'Explore Analytics'
    },
    {
      title: 'Movie Collection',
      icon: <MovieIcon sx={{ fontSize: 40, color: '#3B82F6' }} />,
      description: 'Manage your movie database with easy CRUD operations.',
      action: () => navigate('/movies'),
      buttonText: 'View Movies'
    },
    {
      title: 'AI Prediction',
      icon: <PsychologyIcon sx={{ fontSize: 40, color: '#8B5CF6' }} />,
      description: 'Predict movie ratings using our advanced AI model.',
      action: () => navigate('/prediction'),
      buttonText: 'Try Prediction'
    }
  ];

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ 
      minHeight: '90vh',
      bgcolor: 'background.default'
    }}>
      {/* Hero Section */}
      <Container maxWidth="xl">
        {/* Image Banner */}
        <Box
          sx={{
            width: '100%',
            height: { xs: 200, sm: 260, md: 320 },
            mb: 4,
            position: 'relative',
            borderRadius: 2,
            overflow: 'hidden',
            backgroundImage: 'url(https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=2000&auto=format&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(2,6,23,0.55) 0%, rgba(2,6,23,0.25) 60%, rgba(2,6,23,0.1) 100%)'
            }}
          />
          <Box sx={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', pl: { xs: 2, md: 6 } }}>
            <Box>
              <Typography variant="h4" sx={{ color: 'common.white', fontWeight: 800, mb: 1 }}>
                Welcome to Movie Insights
              </Typography>
              <Typography variant="subtitle1" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                Discover trends and predict success with data-driven analytics
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box sx={{ 
          pt: 12,
          pb: 6,
          textAlign: 'center'
        }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 900,
              letterSpacing: '-0.5px',
              mb: 2,
              background: 'linear-gradient(90deg, #0ea5e9 0%, #2563eb 50%, #10b981 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Movie Insights Platform
          </Typography>
          <Typography
            variant="h5"
            sx={{
              mb: 5,
              color: 'text.secondary',
              maxWidth: '800px',
              mx: 'auto'
            }}
          >
            Discover trends, manage collections, and predict ratings with AI-powered analytics
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
            <Button variant="contained" size="large" onClick={() => navigate('/analytics')} sx={{ textTransform: 'none', px: 4 }} startIcon={<InsightsIcon />}>
              Explore Analytics
            </Button>
            <Button variant="outlined" size="large" onClick={() => navigate('/prediction')} sx={{ textTransform: 'none', px: 4 }} startIcon={<TrendingUpIcon />}>
              Try Prediction
            </Button>
          </Box>
        </Box>

        {/* Feature Cards */}
        <Grid 
          container 
          spacing={4} 
          alignItems="stretch" 
          sx={{ 
            mb: 8,
            flexWrap: { xs: 'wrap', md: 'nowrap' }
          }}
        >
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} lg={4} xl={4} key={index} sx={{ display: 'flex' }}>
              <Card 
                sx={{ 
                  height: '100%',
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundColor: 'background.paper',
                  border: theme => `1px solid ${theme.palette.divider}`,
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: 3
                  }
                }}
              >
                <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                  <Box sx={{ mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography 
                    variant="h5" 
                    component="h2" 
                    sx={{ mb: 2, color: 'text.primary' }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: 'center', pb: 3 }}>
                  <Button 
                    variant="contained"
                    onClick={feature.action}
                    sx={{
                      textTransform: 'none',
                      borderRadius: 2,
                      px: 4,
                      background: theme => `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                      '&:hover': { opacity: 0.95 }
                    }}
                  >
                    {feature.buttonText}
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Stats Section */}
        <Paper sx={{ p: 4, mb: 8, border: theme => `1px solid ${theme.palette.divider}`, borderRadius: 4 }}>
          <Grid container spacing={4} justifyContent={'space-around'}>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ color: '#6EE7B7', fontWeight: 700 }}>
                  {stats?.totalMovies || 0}
                </Typography>
                <Typography color="text.secondary">
                  Movies Analyzed
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ color: '#3B82F6', fontWeight: 700 }}>
                  {stats?.averageRating?.toFixed(1) || 0}
                </Typography>
                <Typography color="text.secondary">
                  Prediction Accuracy
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h3" sx={{ color: '#8B5CF6', fontWeight: 700 }}>
                  24/7
                </Typography>
                <Typography color="text.secondary">
                  AI-Powered Insights
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Charts Row */}
        <Grid container spacing={3} sx={{ mb: 6 }} justifyContent={'space-around'}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, height: '100%', border: theme => `1px solid ${theme.palette.divider}` }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
                <InsightsIcon color="primary" />
                <Typography variant="h6">Top Genres</Typography>
              </Box>
              <Box sx={{ height: { xs: 240, md: 300 } }}>
                {stats?.genreDistribution && (
                  <Pie
                    data={{
                      labels: Object.keys(stats.genreDistribution),
                      datasets: [{
                        data: Object.values(stats.genreDistribution),
                        backgroundColor: ['#60a5fa','#34d399','#f59e0b','#f472b6','#10b981','#818cf8','#f87171']
                      }]
                    }}
                    options={{ maintainAspectRatio: false, responsive: true }}
                  />
                )}
              </Box>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, height: '100%', border: theme => `1px solid ${theme.palette.divider}` }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
                <TrendingUpIcon color="secondary" />
                <Typography variant="h6">Rating Trends</Typography>
              </Box>
              <Box sx={{ height: { xs: 240, md: 300 } }}>
                {stats?.ratingTrends && (
                  <Line
                    data={{
                      labels: Object.keys(stats.ratingTrends),
                      datasets: [{
                        label: 'Avg Rating',
                        data: Object.values(stats.ratingTrends),
                        borderColor: '#2563eb',
                        tension: 0.2
                      }]
                    }}
                    options={{ responsive: true, maintainAspectRatio: false }}
                  />
                )}
              </Box>
            </Paper>
          </Grid>
          <Grid item xs={12}>
            <Paper sx={{ p: 3, border: theme => `1px solid ${theme.palette.divider}` }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
                <BoltIcon color="warning" />
                <Typography variant="h6">Ratings Distribution</Typography>
              </Box>
              <Box sx={{ height: { xs: 260, md: 340 } }}>
                {stats?.ratingDistribution && (
                  <Bar
                    data={{
                      labels: Object.keys(stats.ratingDistribution),
                      datasets: [{
                        label: 'Number of Movies',
                        data: Object.values(stats.ratingDistribution),
                        backgroundColor: 'rgba(37, 99, 235, 0.35)'
                      }]
                    }}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: { y: { beginAtZero: true } }
                    }}
                  />
                )}
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Dashboard;