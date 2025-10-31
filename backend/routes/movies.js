const express = require("express");
const router = express.Router();
const db = require("../db");

// ---------------------- CRUD ----------------------

// Get all movies
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Movies ORDER BY id");
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new movie
router.post("/", async (req, res) => {
  try {
    const { title, genre, director, main_cast, budget, runtime, year, rating, votes } = req.body;
    const [result] = await db.query(
      "INSERT INTO Movies (title, genre, director, main_cast, budget, runtime, year, rating, votes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [title, genre, director, main_cast, budget, runtime, year, rating, votes]
    );
    res.json({ id: result.insertId, message: "Movie added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update movie
router.put("/:id", async (req, res) => {
  try {
    const { title, genre, director, main_cast, budget, runtime, year, rating, votes } = req.body;
    const [result] = await db.query(
      "UPDATE Movies SET title=?, genre=?, director=?, main_cast=?, budget=?, runtime=?, year=?, rating=?, votes=? WHERE id=?",
      [title, genre, director, main_cast, budget, runtime, year, rating, votes, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: "Movie not found" });
    res.json({ message: "Movie updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// Delete movie
router.delete("/:id", async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM Movies WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: "Movie not found" });
    res.json({ message: "Movie deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------------------- Analytics ----------------------

// Top rated movies (limit optional)
router.get("/analytics/top-rated", async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 5;
    const [rows] = await db.query("SELECT * FROM Movies ORDER BY rating DESC LIMIT ?", [limit]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Avg rating by genre
router.get("/analytics/genre-averages", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT genre, AVG(rating) AS avg_rating, COUNT(*) AS cnt FROM Movies GROUP BY genre"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Movies by genre
router.get("/analytics/by-genre/:genre", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Movies WHERE genre = ?", [req.params.genre]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Avg rating by director
router.get("/analytics/director-averages", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT director, AVG(rating) AS avg_rating, COUNT(*) AS cnt FROM Movies GROUP BY director"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Rating trends by year
router.get("/analytics/year-trends", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT year, AVG(rating) AS avg_rating, COUNT(*) AS cnt FROM Movies GROUP BY year ORDER BY year ASC"
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Combined analytics for frontend dashboard
router.get("/analytics", async (req, res) => {
  try {
    const [summaryRows] = await db.query(
      "SELECT COUNT(*) AS total, AVG(rating) AS avg_rating FROM Movies"
    );

    const [popularGenreRows] = await db.query(
      "SELECT genre, COUNT(*) AS cnt FROM Movies GROUP BY genre ORDER BY cnt DESC LIMIT 1"
    );

    const [genreDistRows] = await db.query(
      "SELECT genre, COUNT(*) AS cnt FROM Movies GROUP BY genre"
    );

    const [yearDistRows] = await db.query(
      "SELECT year, COUNT(*) AS cnt FROM Movies GROUP BY year ORDER BY year ASC"
    );

    const [ratingTrendRows] = await db.query(
      "SELECT year, AVG(rating) AS avg_rating FROM Movies GROUP BY year ORDER BY year ASC"
    );

    const [allRatingsRows] = await db.query(
      "SELECT rating FROM Movies WHERE rating IS NOT NULL"
    );

    const genreDistribution = {};
    for (const r of genreDistRows) genreDistribution[r.genre] = Number(r.cnt);

    const yearDistribution = {};
    for (const r of yearDistRows) yearDistribution[r.year] = Number(r.cnt);

    const ratingTrends = {};
    for (const r of ratingTrendRows) ratingTrends[r.year] = Number(parseFloat(r.avg_rating).toFixed(2));

    // Build rating distribution in 10 buckets: 0-1, 1-2, ..., 9-10
    const ratingDistribution = {
      '0-1': 0, '1-2': 0, '2-3': 0, '3-4': 0, '4-5': 0,
      '5-6': 0, '6-7': 0, '7-8': 0, '8-9': 0, '9-10': 0
    };
    for (const r of allRatingsRows) {
      const val = Number(r.rating);
      if (isNaN(val)) continue;
      const idx = Math.min(9, Math.max(0, Math.floor(val)));
      const label = idx === 9 ? '9-10' : `${idx}-${idx+1}`;
      ratingDistribution[label] += 1;
    }

    res.json({
      totalMovies: Number(summaryRows[0]?.total || 0),
      averageRating: Number(parseFloat(summaryRows[0]?.avg_rating || 0).toFixed(2)),
      popularGenre: popularGenreRows[0]?.genre || null,
      genreDistribution,
      ratingTrends,
      yearDistribution,
      ratingDistribution
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single movie by ID (placed after analytics to avoid route conflicts)
router.get("/:id", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM Movies WHERE id = ?", [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: "Movie not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
