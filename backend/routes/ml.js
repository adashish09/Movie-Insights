// const express = require("express");
// const router = express.Router();

// // ML Prediction (to be connected with Flask/ML service)
// router.post("/predict", async (req, res) => {
//   try {
//     // Placeholder until ML integration
//     const { title, genre, budget, runtime, release_year } = req.body;

//     // Simulated predicted rating (will be replaced with real model call)
//     const fakePrediction = (Math.random() * 4 + 6).toFixed(1); // random 6.0 - 10.0

//     res.json({
//       title,
//       genre,
//       budget,
//       runtime,
//       release_year,
//       predicted_rating: fakePrediction
//     });
//   } catch (err) {
//     res.status(500).json({ error: "Prediction failed" });
//   }
// });

// module.exports = router;


// backend/routes/ml.js
const express = require("express");
const axios = require("axios");
const router = express.Router();

// Route to forward prediction requests to Flask ML service
router.post("/predict", async (req, res) => {
  try {
    const flaskUrl = "http://127.0.0.1:5001/predict"; // Flask model API endpoint

    // Normalize payload: map release_year -> year expected by Flask
    const body = { ...req.body };
    if (body.release_year && !body.year) {
      body.year = body.release_year;
    }

    // Forward the normalized request body to Flask
    const response = await axios.post(flaskUrl, body);

    // Send Flask's prediction result back to frontend
    res.json(response.data);
  } catch (err) {
    console.error("❌ Error connecting to Flask model:", err.message);
    res.status(500).json({
      error: "Prediction service unavailable. Check if Flask server is running.",
    });
  }
});

module.exports = router;
