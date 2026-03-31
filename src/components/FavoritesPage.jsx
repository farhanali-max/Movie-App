import React from "react";
import "../App.css";

const FavoritesPage = ({ favorites, onRemove, onMovieClick, onBack }) => {
  return (
    <div className="movie-lists">

      
      <button className="back-btn" onClick={onBack}>
        ⬅ Back to Home
      </button>

      <h2>❤️ Your Favorites</h2>

      
      {favorites.length === 0 ? (
        <div className="empty-state">
          <h3>No favorite movies yet 😔</h3>
          <p>Go add some movies!</p>
        </div>
      ) : (
        <div className="movies-grid">

          {favorites.map((movie) => (
            <div key={movie.id} className="movie-card">

              <img
                src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                alt={movie.title}
                onClick={() => onMovieClick(movie.id)}
              />

              <h3>{movie.title}</h3>

              <button
                className="remove-btn"
                onClick={() => onRemove(movie.id)}
              >
                ❌ Remove
              </button>

            </div>
          ))}

        </div>
      )}
    </div>
  );
};

export default FavoritesPage;