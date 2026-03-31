import React from "react";

const Footer = () => {
  return (
    <footer style={{ textAlign: "center", padding: "8px", background: "black", color: "#fff", marginTop: "20px" }}>
      <p>© {new Date().getFullYear()} Movie App. All rights reserved.</p>
      
    </footer>
  );
};

export default Footer;