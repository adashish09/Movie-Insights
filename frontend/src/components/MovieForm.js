import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Grid,
  Typography,
  MenuItem,
  Paper
} from '@mui/material';

const GENRES = [
  'Action', 'Adventure', 'Animation', 'Comedy', 'Crime',
  'Documentary', 'Drama', 'Family', 'Fantasy', 'Horror',
  'Mystery', 'Romance', 'Sci-Fi', 'Thriller'
];

const MovieForm = ({ initialData, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState(initialData || {
    title: '',
    genre: '',
    director: '',
    release_year: new Date().getFullYear(),
    runtime: '',
    budget: '',
    rating: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Paper sx={{ p: 3, borderRadius: 2 }}>
      <Box component="form" onSubmit={handleSubmit}>
        <Typography variant="h6" gutterBottom>
          {initialData ? 'Edit Movie' : 'Add New Movie'}
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              name="title"
              label="Movie Title"
              value={formData.title}
              onChange={handleChange}
              fullWidth
              required
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              name="genre"
              label="Genre"
              select
              value={formData.genre}
              onChange={handleChange}
              fullWidth
              required
            >
              {GENRES.map(genre => (
                <MenuItem key={genre} value={genre}>
                  {genre}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              name="director"
              label="Director"
              value={formData.director}
              onChange={handleChange}
              fullWidth
              required
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              name="release_year"
              label="Release Year"
              type="number"
              value={formData.release_year}
              onChange={handleChange}
              fullWidth
              required
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              name="runtime"
              label="Runtime (minutes)"
              type="number"
              value={formData.runtime}
              onChange={handleChange}
              fullWidth
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              name="budget"
              label="Budget ($)"
              type="number"
              value={formData.budget}
              onChange={handleChange}
              fullWidth
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              name="rating"
              label="Rating"
              type="number"
              value={formData.rating}
              onChange={handleChange}
              fullWidth
              InputProps={{
                inputProps: { 
                  min: 0,
                  max: 10,
                  step: 0.1
                }
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
              <Button 
                variant="outlined" 
                onClick={onCancel}
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                variant="contained"
              >
                {initialData ? 'Update' : 'Add'} Movie
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
};

export default MovieForm;