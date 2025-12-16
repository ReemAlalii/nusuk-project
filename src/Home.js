import React from "react";
import "./App.css";
import Logo from "../src/assets/logo.png";

function Home() {
  return (
    <div className="home-container">
      <header className="hero-section">
        <div className="hero-text">
          <h1>رحلتك نحو الراحة والطمأنينة</h1>
          <p>نقدم لك أفضل خدمات الحجز للحج والعمرة بسهولة وسرعة.</p>
          <button className="gold-btn">احجز الآن</button>
        </div>
      </header>
    </div>
  );
}

export default Home;