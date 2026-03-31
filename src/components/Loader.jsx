import React from "react";
import "../App.css";

const Loader = () => {
  return (
    <div className="loader">
      <div className="spinner"></div>
      <p>Loading movies...</p>
    </div>
  );
};

export default Loader;