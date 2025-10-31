import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Dialog,
  IconButton,
  Alert,
  Snackbar,
  Paper,
  InputAdornment,
  TextField,
  Fade
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import MovieTable from '../components/MovieTable';
import MovieForm from '../components/MovieForm';
import movieApi from '../api/movieApi';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [editMovie, setEditMovie] = useState(null);
  const [alert, setAlert] = useState({ open: false, message: '', severity: 'success' });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredMovies, setFilteredMovies] = useState([]);

  useEffect(() => {
    fetchMovies();
  }, []);

  useEffect(() => {
    const filtered = movies.filter(movie => 
      movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.director.toLowerCase().includes(searchQuery.toLowerCase()) ||
      movie.genre.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredMovies(filtered);
  }, [searchQuery, movies]);

  const fetchMovies = async () => {
    try {
      const response = await movieApi.getMovies();
      setMovies(response.data);
      setFilteredMovies(response.data);
    } catch (error) {
      showAlert('Failed to fetch movies', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    try {
      if (editMovie) {
        await movieApi.updateMovie(editMovie.id, formData);
        showAlert('Movie updated successfully');
      } else {
        await movieApi.addMovie(formData);
        showAlert('Movie added successfully');
      }
      fetchMovies();
      handleCloseDialog();
    } catch (error) {
      showAlert('Operation failed', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await movieApi.deleteMovie(id);
      showAlert('Movie deleted successfully');
      fetchMovies();
    } catch (error) {
      showAlert('Delete failed', 'error');
    }
  };

  const handleEdit = (movie) => {
    setEditMovie(movie);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditMovie(null);
  };

  const showAlert = (message, severity = 'success') => {
    setAlert({ open: true, message, severity });
  };

  return (
    <Box sx={{ 
      minHeight: '90vh',
      py: 4,
      bgcolor: 'background.default'
    }}>
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(90deg, #6EE7B7 0%, #3B82F6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Movie Collection
          </Typography>
          
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpenDialog(true)}
            sx={{
              textTransform: 'none',
              borderRadius: 2,
              background: 'linear-gradient(90deg,#6EE7B7 0%,#3B82F6 100%)',
              '&:hover': {
                background: 'linear-gradient(90deg,#4AE7B7 0%,#2B82F6 100%)'
              }
            }}
          >
            Add Movie
          </Button>
        </Box>

        <Paper sx={{ p: 2, mb: 3, border: theme => `1px solid ${theme.palette.divider}` }}>
          <TextField
            fullWidth
            variant="outlined"
            placeholder="Search movies by title, director, or genre..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton>
                    <FilterListIcon />
                  </IconButton>
                </InputAdornment>
              )
            }}
          />
        </Paper>

        <Fade in={!loading}>
          <Paper sx={{ border: theme => `1px solid ${theme.palette.divider}` }}>
            <MovieTable 
              movies={filteredMovies}
              onEdit={handleEdit}
              onDelete={handleDelete}
              loading={loading}
            />
          </Paper>
        </Fade>

        <Dialog 
          open={openDialog}
          onClose={handleCloseDialog}
          maxWidth="md"
          fullWidth
          PaperProps={{ sx: { border: theme => `1px solid ${theme.palette.divider}` } }}
        >
          <MovieForm
            initialData={editMovie}
            onSubmit={handleSubmit}
            onCancel={handleCloseDialog}
          />
        </Dialog>

        <Snackbar
          open={alert.open}
          autoHideDuration={6000}
          onClose={() => setAlert({ ...alert, open: false })}
        >
          <Alert 
            severity={alert.severity}
            onClose={() => setAlert({ ...alert, open: false })}
            sx={{ width: '100%' }}
          >
            {alert.message}
          </Alert>
        </Snackbar>
      </Container>
    </Box>
  );
};

export default Movies;