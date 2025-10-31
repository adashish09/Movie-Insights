const express = require("express");
const cors = require("cors");

const moviesRouter = require("./routes/movies");
const mlRouter = require("./routes/ml");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.get("/", (req, res) => res.send("Movie Insights API Running"));
app.use("/api/movies", moviesRouter);
app.use("/api/ml", mlRouter);

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
