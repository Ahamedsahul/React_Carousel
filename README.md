## Ex05 Image Carousel
## Date: 07-12-2026

## AIM
To create a Image Carousel using React

## ALGORITHM

STEP 1 Initial Setup:
Input: A list of images to display in the carousel.

Output: A component displaying the images with navigation controls (e.g., next/previous buttons).

Step 2 State Management:
Use a state variable (currentIndex) to track the index of the current image displayed.

The carousel starts with the first image, so initialize currentIndex to 0.

Step 3 Navigation Controls:
Next Image: When the "Next" button is clicked, increment currentIndex.

If currentIndex is at the end of the image list (last image), loop back to the first image using modulo: currentIndex = (currentIndex + 1) % images.length;

Previous Image: When the "Previous" button is clicked, decrement currentIndex.

If currentIndex is at the beginning (first image), loop back to the last image: currentIndex = (currentIndex - 1 + images.length) % images.length;

Step 4 Displaying the Image:
The currentIndex determines which image is displayed.

Using the currentIndex, display the corresponding image from the images list.

Step 5 Auto-Rotation:
Set an interval to automatically change the image after a set amount of time (e.g., 3 seconds).

Use setInterval to call the nextImage() function at regular intervals.

Clean up the interval when the component unmounts using clearInterval to prevent memory leaks.

## PROGRAM:

app.jsx
```jsx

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
```
App.css
```css

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #eaf2f8;
}

.container {
  text-align: center;
  padding: 30px;
}

h1 {
  color: #1a237e;
}

.carousel {
  background: white;
  width: 600px;
  margin: 30px auto;
  padding: 20px;
  border-radius: 15px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.2);
}

.carousel img {
  width: 100%;
  height: 350px;
  object-fit: cover;
  border-radius: 10px;
}

.carousel h2 {
  color: #333;
}

button {
  padding: 12px 25px;
  margin: 10px;
  background: #1a237e;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background: #3949ab;
}

p {
  font-weight: bold;
}
```
## OUTPUT

<img width="1917" height="968" alt="image" src="https://github.com/user-attachments/assets/54153601-63ff-4104-a5f7-51e9bc6be913" />

<img width="1917" height="962" alt="image" src="https://github.com/user-attachments/assets/a39981a4-ba00-49fc-aa65-c173f64debd3" />

## RESULT
The program for creating Image Carousel using React is executed successfully.
