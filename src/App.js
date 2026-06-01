import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // load movies
  useEffect(() => {
    fetch("/api/movies")
      .then((res) => res.json())
      .then((data) => setMovies(data))
      .catch((err) => console.log(err));
  }, []);

  // load single movie
  const openMovie = (id) => {
    fetch(`/api/movies/${id}`)
      .then((res) => res.json())
      .then((data) => setSelectedMovie(data));
  };

  const closeMovie = () => setSelectedMovie(null);

  // DETAILS PAGE
  if (selectedMovie) {
    return (
      <div className="container">
        <button className="back-btn" onClick={closeMovie}>
          ← Back
        </button>

        <div className="details-card">
          <h1>{selectedMovie.title}</h1>
          <p className="tagline">{selectedMovie.tagline}</p>

          <p><b>Overview:</b> {selectedMovie.overview}</p>
          <p><b>Release Date:</b> {new Date(selectedMovie.release_date).toLocaleDateString()}</p>
          <p><b>Runtime:</b> {selectedMovie.runtime} minutes</p>
          <p><b>Rating:</b> {selectedMovie.vote_average}/10</p>
        </div>
      </div>
    );
  }

  // LIST PAGE
  return (
    <div className="container">
      <h1 className="title">🎬 Movies</h1>

      <div className="grid">
        {movies.map((movie) => (
          <div key={movie.id} className="card" onClick={() => openMovie(movie.id)}>
            <h3>{movie.title}</h3>
            <p>{movie.tagline}</p>
            <span>⭐ {movie.vote_average}/10</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;