import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Tooltip,
  Typography
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const MovieTable = ({ movies, onEdit, onDelete }) => {
  return (
    <TableContainer component={Paper} sx={{ borderRadius: 2, border: theme => `1px solid ${theme.palette.divider}` }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: 600 }}>Title</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Genre</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Director</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Year</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Rating</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {movies.map((movie) => (
            <TableRow key={movie.id} hover>
              <TableCell>
                <Typography variant="subtitle2">{movie.title}</Typography>
              </TableCell>
              <TableCell>{movie.genre}</TableCell>
              <TableCell>{movie.director}</TableCell>
              <TableCell>{movie.year ?? movie.release_year}</TableCell>
              <TableCell>{movie.rating?.toFixed(1) || 'N/A'}</TableCell>
              <TableCell>
                <Tooltip title="Edit">
                  <IconButton size="small" onClick={() => onEdit(movie)}>
                    <EditIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete">
                  <IconButton size="small" onClick={() => onDelete(movie.id)}>
                    <DeleteIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default MovieTable;