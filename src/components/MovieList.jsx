import React from "react";
import "../App.css";
import useFetch from "../hooks/useFetch";
import Loader from "./Loader";
import Error from "./Error";

const API_KEY = "48a2fab86df7ebf90d08337f52129a60";
const BASE_URL = "https://api.themoviedb.org/3";

const categories = [
  { title: "Now Playing", endpoint: "/movie/now_playing" },
  { title: "Popular", endpoint: "/movie/popular" },
  { title: "Top Rated", endpoint: "/movie/top_rated" },
  { title: "Upcoming", endpoint: "/movie/upcoming" },
];

const MovieList = ({ onMovieClick }) => {
  return (
    <div className="movie-lists">
      {categories.map((cat) => {
        const { data, loading, error } = useFetch(
          `${BASE_URL}${cat.endpoint}?api_key=${API_KEY}`
        );

        if (loading) return <Loader key={cat.title} />;
        if (error) return <Error key={cat.title} message={error} />;

        return (
          <div key={cat.title} className="category-section">
            <h2>{cat.title}</h2>

            <div className="movies-row">
              {data?.results?.slice(0, 8).map((movie) => (
                <div
                  key={movie.id}
                  className="movie-card"
                  onClick={() => onMovieClick(movie.id)}
                >
                  <img
                    src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                    alt={movie.title}
                  />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MovieList;