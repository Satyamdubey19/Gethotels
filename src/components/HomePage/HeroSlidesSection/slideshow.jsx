import React from "react";
// import '../../../style.css';
import { useState, useEffect } from "react";

const Slideshow = ({ slides }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div className="slideshow" id="slideshow-container">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hotelslide ${index === currentSlide ? "active" : ""}`}
        >
          <img src={slide.imgSrc} alt={slide.alt} />
          
          <div className="slidename">
            {slide.name}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Slideshow;