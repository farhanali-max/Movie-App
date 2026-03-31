import React from "react";
import "../App.css";

const Error = ({ message }) => {
  return (
    <div className="error">
      <h2>⚠️ Something went wrong</h2>
      <p>{message || "Unable to load data. Please try again."}</p>
    </div>
  );
};

export default Error;