const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3001;

// Load movie data
const moviesPath = path.join(__dirname, "movies_metadata.json");
const movies = JSON.parse(fs.readFileSync(moviesPath, "utf-8"));

// Allow JSON responses
app.use(express.json());

// CORS (important for React)
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "*");
  next();
});

// GET all movies
app.get("/api/movies", (req, res) => {
  const simplified = movies.map((m) => ({
    id: m.id,
    title: m.title,
    tagline: m.tagline,
    vote_average: m.vote_average,
  }));

  res.json(simplified);
});

// GET single movie
app.get("/api/movies/:id", (req, res) => {
  const movie = movies.find((m) => m.id == req.params.id);

  if (!movie) {
    return res.status(404).json({ message: "Movie not found" });
  }

  res.json(movie);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});