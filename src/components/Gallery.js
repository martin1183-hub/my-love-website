import React from "react";
import pic1 from "../assets/pic1.jpg";
import pic2 from "../assets/pic2.jpg";

function Gallery({ nextPage }) {
  const memories = [
    { img: pic1, text: "Our First Date 🥰" },
    { img: pic2, text: "Unforgettable Trip ✈️" },
  ];

  return (
    <div className="gallery">
      <h2>Our Memories</h2>
      <div className="gallery-grid">
        {memories.map((m, i) => (
          <div key={i} className="memory-card">
            <img src={m.img} alt={m.text} />
            <p>{m.text}</p>
          </div>
        ))}
      </div>
      <button onClick={nextPage}>Final Surprise 🎁</button>
    </div>
  );
}

export default Gallery;
