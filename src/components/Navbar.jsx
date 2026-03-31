import React from "react";
import "../App.css";

const Navbar = ({ searchTerm, setSearchTerm, onFavoritesClick }) => {
  return (
    <nav className="navbar">
      
      <h2 className="logo">Movie App</h2>

      <div className="right-section">
        
        <input
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <button 
          onClick={onFavoritesClick} 
          className="fav-btn"
        >
          ❤️ Favorites
        </button>

      </div>
    </nav>
  );
};

export default Navbar;