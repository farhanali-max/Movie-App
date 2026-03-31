import React, { useState } from "react";

const FAQs = () => {
  const faqs = [
    { q: "How do I search a movie?", a: "Type in the search bar and press Enter." },
    { q: "Can I save favorite movies?", a: "Yes, click ❤️ on a movie to save it." },
    { q: "How to remove favorite movies?", a: "Go to Favorites and click ❌ to remove." },
    { q: "Is this app free?", a: "Yes, it uses TMDB API for free." },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", color: "Black" }}>FAQs</h2>
      {faqs.map((item, idx) => (
        <div
          key={idx}
          style={{
            margin: "10px 0",
            padding: "4px",
            background: "#2c2c2c",
            color: "white",
            fontSize: "18px",
            borderRadius: "5px",
            cursor: "pointer"
          }}
          onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
        >
          <h4 style={{marginLeft: "20px"}}>{item.q}</h4>
          {openIndex === idx && <p style={{ marginTop: "5px", marginLeft: "20px" }}>{item.a}</p>}
        </div>
      ))}
    </div>
  );
};

export default FAQs;





