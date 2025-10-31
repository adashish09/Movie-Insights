import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Paper,
  Typography,
  CircularProgress,
  Card,
  CardContent,
  Tab,
  Tabs,
  useTheme
} from '@mui/material';
import {
  Chart as ChartJS,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement
} from 'chart.js';
import { Pie, Line, Bar } from 'react-chartjs-2';
import movieApi from '../api/movieApi';

ChartJS.register(
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Analytics = () => {
  const theme = useTheme();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: theme.palette.text.primary
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: theme.palette.divider
        },
        ticks: {
          color: theme.palette.text.secondary
        }
      },
      x: {
        grid: {
          color: theme.palette.divider
        },
        ticks: {
          color: theme.palette.text.secondary
        }
      }
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await movieApi.getAnalytics();
      setData(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box 
        sx={{ 
          display: 'flex', 
          justifyContent: 'center', 
          alignItems: 'center',
          minHeight: '80vh' 
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box 
      sx={{ 
        minHeight: '90vh',
        py: 4,
        bgcolor: 'background.default'
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          sx={{
            mb: 4,
            fontWeight: 700
          }}
        >
          Movie Analytics Dashboard
        </Typography>

        {/* Quick Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            { label: 'Total Movies', value: data?.totalMovies || 0 },
            { label: 'Average Rating', value: (data?.averageRating || 0).toFixed(1) },
            { label: 'Most Popular Genre', value: data?.popularGenre || 'N/A' }
          ].map((stat, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card 
                sx={{ 
                  background: 'rgba(255,255,255,0.03)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.1)'
                }}
              >
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography color="text.secondary" gutterBottom>
                    {stat.label}
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    {stat.value}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Charts Section */}
        <Paper sx={{ p: 3, border: theme => `1px solid ${theme.palette.divider}` }}>
          <Tabs 
            value={activeTab} 
            onChange={(e, newValue) => setActiveTab(newValue)}
            sx={{ mb: 3 }}
          >
            <Tab label="Genre Distribution" />
            <Tab label="Rating Trends" />
            <Tab label="Year Distribution" />
          </Tabs>

          <Box sx={{ height: 400 }}>
            {activeTab === 0 && data?.genreDistribution && (
              <Pie
                data={{
                  labels: Object.keys(data.genreDistribution),
                  datasets: [{
                    data: Object.values(data.genreDistribution),
                    backgroundColor: [
                      '#6EE7B7',
                      '#3B82F6',
                      '#8B5CF6',
                      '#EC4899',
                      '#F43F5E',
                      '#10B981',
                      '#6366F1'
                    ]
                  }]
                }}
              />
            )}

            {activeTab === 1 && data?.ratingTrends && (
              <Line
                data={{
                  labels: Object.keys(data.ratingTrends),
                  datasets: [{
                    label: 'Average Rating',
                    data: Object.values(data.ratingTrends),
                    borderColor: '#3B82F6',
                    tension: 0.1
                  }]
                }}
                options={chartOptions}
              />
            )}

            {activeTab === 2 && data?.yearDistribution && (
              <Bar
                data={{
                  labels: Object.keys(data.yearDistribution),
                  datasets: [{
                    label: 'Number of Movies',
                    data: Object.values(data.yearDistribution),
                    backgroundColor: '#6EE7B7'
                  }]
                }}
                options={chartOptions}
              />
            )}
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Analytics;