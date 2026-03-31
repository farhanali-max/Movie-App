import React, { useEffect, useState } from "react";
import "../App.css";
import useFetch from "../hooks/useFetch";
import Loader from "./Loader";               
import Error from "./Error";               

const API_KEY = "48a2fab86df7ebf90d08337f52129a60";
const BASE_URL = "https://api.themoviedb.org/3";

const MovieCard = ({ onMovieClick }) => {

  
  const { data, loading, error } = useFetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}`
  );

  const movies = data?.results?.slice(0, 7) || [];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (movies.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % movies.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [movies]);

  
  if (loading) return <Loader />;

  if (error) return <Error message={error} />;

  return (
    <div className="slider">
      {movies.map((movie, index) => (
        <div
          className={`slide ${index === currentIndex ? "active" : ""}`}
          key={movie.id}
          onClick={() => onMovieClick(movie.id)}
        >
          <img
            src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
            alt={movie.title}
          />

          <div className="overlay">
            <h1>{movie.title}</h1>
            <p>{movie.overview.slice(0, 100)}...</p>
            <button onClick={() => onMovieClick(movie.id)}>Watch Now</button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MovieCard;
