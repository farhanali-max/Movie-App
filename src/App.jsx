import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import MovieCard from "./components/MovieCard";
import MovieList from "./components/MovieList";
import SearchPage from "./components/SearchPage";
import MovieDetails from "./components/MovieDetails";
import FavoritesPage from "./components/FavoritesPage";
import useLocalStorage from "./hooks/useLocalStorage";
import FAQs from "./components/FAQS";
import Footer from "./components/Footer";
import Toast from "./components/Toast";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMovieId, setSelectedMovieId] = useState(null);
  const [toast, setToast] = useState(false);


  const [favorites, setFavorites] = useLocalStorage("favorites", []);

  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) {
      setFavorites(JSON.parse(stored));
    }
  }, []);


  const addToFavorites = (movie) => {
    setToast(true);
    setFavorites((prev) => {
      if (prev.find((m) => m.id === movie.id)) return prev;
      return [...prev, movie];
    });
  };

  const removeFromFavorites = (id) => {
    setFavorites((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <>
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onFavoritesClick={() => setShowFavorites(true)}
      />

      {showFavorites ? (
        <FavoritesPage
          favorites={favorites}
          onRemove={removeFromFavorites}
          onMovieClick={(id) => setSelectedMovieId(id)}
          onBack={() => {
            setShowFavorites(false);
            setSearchTerm("");
          }}
        />
      ) : searchTerm.trim() === "" ? (
        <>
         
          <MovieCard onMovieClick={(id) => setSelectedMovieId(id)} />
          <MovieList onMovieClick={(id) => setSelectedMovieId(id)} />
          <FAQs />
          <Footer />
          


        </>
      ) : (
        <SearchPage
          searchTerm={searchTerm}
          onMovieClick={(id) => setSelectedMovieId(id)}
        />
      )}

      <MovieDetails
        movieId={selectedMovieId}
        onClose={() => setSelectedMovieId(null)}
        onAddToFavorites={addToFavorites}
      />
       {toast && (
            <Toast
              message="Movie added to favorites!"
              onHide={() => setToast(false)}  
            />
          )}
    </>
  );
}

export default App;