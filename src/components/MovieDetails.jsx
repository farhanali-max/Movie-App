import React from "react";              
import "../App.css";
import useFetch from "../hooks/useFetch"; 
import Loader from "./Loader";
import Error from "./Error";

const API_KEY = "48a2fab86df7ebf90d08337f52129a60";
const BASE_URL = "https://api.themoviedb.org/3";

const MovieDetails = ({ movieId, onClose, onAddToFavorites }) => {

  const { data: movie, loading, error } = useFetch(
    movieId ? `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}` : null
  );

  if (!movieId) return null;

  if (loading) {
    return (
      <div className="modal-overlay">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="modal-overlay">
        <Error message={error} />
      </div>
    );
  }

  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          X
        </button>

        <img
          className="modal-backdrop"
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt={movie.title}
        />

        <div className="modal-details">
          <h1>{movie.title}</h1>

          <p>
            {movie.overview
              ? movie.overview.slice(0, 200) + "..."
              : "No description available"}
          </p>

          <p>
            <strong>Release Date:</strong> {movie.release_date}
          </p>

          <p>
            <strong>Rating:</strong> {movie.vote_average} ⭐
          </p>

          <button
            className="fav-add-btn"
            onClick={() => onAddToFavorites(movie)}
          >
            ❤️ Add to Favorites
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
