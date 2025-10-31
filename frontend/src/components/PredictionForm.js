import React, { useState, useEffect } from 'react';
import {
  Box,
  Grid,
  TextField,
  Button,
  Paper,
  Typography,
  Autocomplete,
  InputAdornment,
  Slider,
  CircularProgress,
  Stack,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  TipsAndUpdates as TipsIcon,
  History as HistoryIcon,
  Clear as ClearIcon
} from '@mui/icons-material';
import movieApi from '../api/movieApi';

const CACHE_KEY = 'movie_predictions_history';
const MAX_HISTORY = 5;

const GENRES = [
  "Action", "Adventure", "Animation", "Comedy", "Crime", "Documentary",
  "Drama", "Family", "Fantasy", "History", "Horror", "Music", "Mystery",
  "Romance", "Sci-Fi", "Sport", "Thriller", "War", "Western"
];

const TIPS = [
  "Include accurate budget information for better predictions",
  "Main cast names should be separated by commas",
  "Runtime typically ranges from 80 to 180 minutes",
  "Consider recent trends in your genre selection"
];

const PredictionForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    genre: '',
    director: '',
    main_cast: '',
    budget: '',
    runtime: 120,
    release_year: new Date().getFullYear(),
  });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showTips, setShowTips] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [predictionHistory, setPredictionHistory] = useState([]);

  // Load history from sessionStorage on mount
  useEffect(() => {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
      setPredictionHistory(JSON.parse(cached));
    }
  }, []);

  const updateHistory = (newPrediction) => {
    const updatedHistory = [
      { 
        ...formData, 
        prediction: newPrediction, 
        timestamp: new Date().toISOString() 
      },
      ...predictionHistory
    ].slice(0, MAX_HISTORY);
    
    setPredictionHistory(updatedHistory);
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(updatedHistory));
  };

  const clearHistory = () => {
    setPredictionHistory([]);
    sessionStorage.removeItem(CACHE_KEY);
  };

  const handleChange = (name) => (e, value) => {
    const val = value ?? (e?.target?.value ?? '');
    setFormData(prev => ({ ...prev, [name]: val }));
  };

  const handleSliderChange = (e, value) => {
    setFormData(prev => ({ ...prev, runtime: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setPrediction(null);

    if (!formData.title?.trim() || !formData.genre || !formData.director) {
      setError('Please provide movie title, genre and director.');
      return;
    }

    setLoading(true);
    try {
      const response = await movieApi.getPrediction({
        ...formData,
        budget: formData.budget ? Number(formData.budget) : null,
        runtime: Number(formData.runtime),
        release_year: Number(formData.release_year)
      });
      const predictedRating = response.data.predicted_rating;
      setPrediction(predictedRating);
      updateHistory(predictedRating);
    } catch (err) {
      console.error('Prediction failed:', err);
      setError('Failed to get prediction. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Box component="form" onSubmit={handleSubmit}>
        <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Movie Details
            </Typography>
            <Stack direction="row" spacing={1}>
              <Tooltip title="Prediction History">
                <IconButton onClick={() => setShowHistory(true)}>
                  <HistoryIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="Quick Tips">
                <IconButton onClick={() => setShowTips(true)}>
                  <TipsIcon />
                </IconButton>
              </Tooltip>
            </Stack>
          </Box>

          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                label="Movie Title"
                name="title"
                value={formData.title}
                onChange={handleChange('title')}
                fullWidth
                required
                size="medium"
                placeholder="e.g. The Dark Knight"
              />
            </Grid>

            <Grid item xs={12}>
              <Autocomplete
                freeSolo
                options={GENRES}
                value={formData.genre}
                onChange={handleChange('genre')}
                onInputChange={handleChange('genre')}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Genre"
                    required
                    size="medium"
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Director"
                name="director"
                value={formData.director}
                onChange={handleChange('director')}
                fullWidth
                required
                placeholder="e.g. Christopher Nolan"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Main Cast"
                name="main_cast"
                value={formData.main_cast}
                onChange={handleChange('main_cast')}
                fullWidth
                placeholder="Comma separated names"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Budget"
                name="budget"
                type="number"
                value={formData.budget}
                onChange={handleChange('budget')}
                fullWidth
                InputProps={{
                  startAdornment: <InputAdornment position="start">$</InputAdornment>,
                }}
                placeholder="Movie budget in USD"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Release Year"
                name="release_year"
                type="number"
                value={formData.release_year}
                onChange={handleChange('release_year')}
                fullWidth
                inputProps={{
                  min: 1900,
                  max: new Date().getFullYear() + 1
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <Typography gutterBottom>
                Runtime (minutes): {formData.runtime}
              </Typography>
              <Slider
                value={formData.runtime}
                onChange={handleSliderChange}
                min={60}
                max={240}
                step={5}
                valueLabelDisplay="auto"
                sx={{ mt: 2 }}
              />
            </Grid>

            <Grid item xs={12}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                  sx={{
                    textTransform: 'none',
                    borderRadius: 2,
                    background: 'linear-gradient(90deg,#6EE7B7 0%,#3B82F6 100%)',
                    color: '#04263b',
                    fontWeight: 700,
                    px: 4
                  }}
                >
                  {loading ? <CircularProgress size={24} color="inherit" /> : 'Predict Rating'}
                </Button>

                <Button
                  type="button"
                  variant="outlined"
                  size="large"
                  onClick={() => {
                    setFormData({
                      title: '',
                      genre: '',
                      director: '',
                      main_cast: '',
                      budget: '',
                      runtime: 120,
                      release_year: new Date().getFullYear()
                    });
                    setPrediction(null);
                    setError('');
                  }}
                  disabled={loading}
                  sx={{ textTransform: 'none', borderRadius: 2 }}
                >
                  Reset
                </Button>
              </Stack>
            </Grid>

            {error && (
              <Grid item xs={12}>
                <Typography color="error" variant="body2">
                  {error}
                </Typography>
              </Grid>
            )}

            {prediction !== null && (
              <Grid item xs={12}>
                <Paper
                  sx={{
                    p: 3,
                    mt: 3,
                    borderRadius: 2,
                    bgcolor: 'rgba(99,102,241,0.08)',
                    textAlign: 'center'
                  }}
                >
                  <Typography variant="h3" sx={{ fontWeight: 800, color: '#3B82F6' }}>
                    {prediction.toFixed(1)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Predicted Rating
                  </Typography>
                  <Chip
                    label={`Confidence: ${((1 - Math.abs(prediction - 7.5) / 7.5) * 100).toFixed(1)}%`}
                    color="primary"
                    size="small"
                    sx={{ mt: 1 }}
                  />
                </Paper>
              </Grid>
            )}
          </Grid>
        </Paper>
      </Box>

      {/* Tips Modal */}
      <Dialog 
        open={showTips} 
        onClose={() => setShowTips(false)}
        PaperProps={{
          sx: {
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.1)'
          }
        }}
      >
        <DialogTitle>Quick Tips for Better Predictions</DialogTitle>
        <DialogContent>
          <List>
            {TIPS.map((tip, index) => (
              <ListItem key={index}>
                <ListItemText primary={tip} />
              </ListItem>
            ))}
          </List>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowTips(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* History Modal */}
      <Dialog 
        open={showHistory} 
        onClose={() => setShowHistory(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            background: 'rgba(255,255,255,0.05)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.1)'
          }
        }}
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            Recent Predictions
            <IconButton onClick={clearHistory} size="small">
              <ClearIcon />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          {predictionHistory.length === 0 ? (
            <Typography color="text.secondary" align="center" sx={{ py: 2 }}>
              No prediction history yet
            </Typography>
          ) : (
            <List>
              {predictionHistory.map((item, index) => (
                <ListItem key={index} divider={index !== predictionHistory.length - 1}>
                  <ListItemText
                    primary={item.title}
                    secondary={
                      <>
                        <Typography variant="body2" color="text.secondary">
                          {item.genre} • Directed by {item.director}
                        </Typography>
                        <Typography variant="h6" color="primary">
                          Predicted: {item.prediction.toFixed(1)}
                        </Typography>
                      </>
                    }
                  />
                </ListItem>
              ))}
            </List>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowHistory(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default PredictionForm;