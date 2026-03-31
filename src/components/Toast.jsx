import React, { useEffect } from "react";
import "../App.css";

const Toast = ({ message, onHide }) => {

  useEffect(() => {
    const timer = setTimeout(() => {
      onHide();        
    }, 1000);

    return () => clearTimeout(timer); 
  }, []);

  return (
    <div className="toast">
      ✅ {message}
    </div>
  );
};

export default Toast;