
import React, { useState } from "react";
import "./App.css";

function App() {
  const wonders = [
    {
      name: "Great Wall of China",
      image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800"
    },
    {
      name: "Petra, Jordan",
      image: "https://images.unsplash.com/photo-1548786811-dd6e453ccca7?w=800"
    },
    {
      name: "Christ the Redeemer, Brazil",
      image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?w=800"
    },
    {
      name: "Machu Picchu, Peru",
      image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?w=800"
    },
    {
      name: "Chichen Itza, Mexico",
      image: "https://images.unsplash.com/photo-1518638150340-f706e86654de?w=800"
    },
    {
      name: "Colosseum, Italy",
      image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800"
    },
    {
      name: "Taj Mahal, India",
      image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800"
    }
  ];

  const [index, setIndex] = useState(0);

  const nextImage = () => {
    setIndex((index + 1) % wonders.length);
  };

  const prevImage = () => {
    setIndex((index - 1 + wonders.length) % wonders.length);
  };

  return (
    <div className="container">
      <h1>Seven Wonders of the World</h1>

      <div className="carousel">
        <img
          src={wonders[index].image}
          alt={wonders[index].name}
        />

        <h2>{wonders[index].name}</h2>

        <div className="buttons">
          <button onClick={prevImage}>Previous</button>
          <button onClick={nextImage}>Next</button>
        </div>

        <p>
          {index + 1} / {wonders.length}
        </p>
      </div>
    </div>
  );
}

export default App;
