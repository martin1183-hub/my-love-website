import React from "react";

function Landing({ nextPage }) {
  return (
    <div className="landing">
      <h1>🎉 Happy Birthday & Anniversary 💖</h1>
      <p>To the most amazing person in my life 💕</p>
      <button onClick={nextPage}>See Our Memories →</button>
    </div>
  );
}

export default Landing;
