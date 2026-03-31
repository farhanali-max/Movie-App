import React from "react";
import "../App.css";
import useDebounce from "../hooks/useDebounce";
import useFetch from "../hooks/useFetch";
import Loader from "./Loader";
import Error from "./Error";

const API_KEY = "48a2fab86df7ebf90d08337f52129a60";
const BASE_URL = "https://api.themoviedb.org/3";

const SearchPage = ({ searchTerm, onMovieClick }) => {
  const debouncedSearch = useDebounce(searchTerm, 500);

  const { data, loading, error } = useFetch(
    debouncedSearch && debouncedSearch.trim().length > 1
      ? `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
          debouncedSearch
        )}`
      : null
  );

  const results = data?.results || [];

  return (
    <div className="search-page">
      <h2>Results for "{debouncedSearch}"</h2>

      {loading && <Loader />}

      {error && <Error message={error} />}

      {!loading && results.length === 0 && debouncedSearch && (
        <div className="empty-state">
          <h3>No movies found 😔</h3>
          <p>Try another name</p>
        </div>
      )}

      <div className="movies-grid">
        {results.map((movie) => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => onMovieClick(movie.id)}
          >
            <img
              src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
              alt={movie.title}
            />
            <h3>{movie.title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchPage;