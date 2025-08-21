import React, { useEffect } from "react";

function Surprise() {
  useEffect(() => {
    // Simple confetti effect using emojis
    const interval = setInterval(() => {
      const emoji = document.createElement("div");
      emoji.innerText = "💖";
      emoji.className = "floating-emoji";
      document.body.appendChild(emoji);

      setTimeout(() => {
        emoji.remove();
      }, 3000);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="surprise">
      <h2>I Love You Forever 💍</h2>
      <p>
        Thank you for being my happiness, my love, and my everything.  
        This is only the beginning of our forever journey 💕
      </p>
    </div>
  );
}

export default Surprise;
