import React, { useState, useEffect, useRef } from "react";
// import '../../../style.css';
import { Link } from "react-router-dom";

const TourSlider = ({ slides }) => {
  const { heading, subheading, tours } = slides;
  const [currentSlide, setCurrentSlide] = useState(0);
  const [cardsPerSlide, setCardsPerSlide] = useState(3);
  const timeoutRef = useRef(null);

  if (!tours || tours.length === 0) {
    return null;
  }

  const totalSlides = Math.ceil(tours.length / cardsPerSlide);

  const moveToNext = () => {
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const handleResize = () => {
      let newCardsPerSlide;
      if (window.innerWidth <= 600) {
        newCardsPerSlide = 1;
      } else if (window.innerWidth <= 1024) {
        newCardsPerSlide = 2;
      } else {
        newCardsPerSlide = 3;
      }
      setCardsPerSlide(newCardsPerSlide);
      setCurrentSlide(0);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(moveToNext, 5000);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [totalSlides]);
  const handlePrevClick = () => {
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNextClick = () => {
    moveToNext();
  };

  const sliderStyle = {
    width: `${(100 * tours.length) / cardsPerSlide}%`,
    transform: `translateX(-${currentSlide * (100 / totalSlides)}%)`,
  };

  const cardStyle = {
    width: `${100 / tours.length}%`,
  };

  return (
    <section>
      <div className="body-container">
        <div className="slider-wrapper-container">
          <div className="slider-header">
            <h1>{heading}</h1>
            <p>{subheading}</p>
          </div>

          <div className="slider-viewport">
            <button
              className="tour-slider-btn tour-prev-btn"
              onClick={handlePrevClick}
            >
              <i className="fa-solid fa-arrow-left"></i>
            </button>
            <button
              className="tour-slider-btn tour-next-btn"
              onClick={handleNextClick}
            >
              <i className="fa-solid fa-arrow-right"></i>
            </button>
            <div className="tour-package-slider" style={sliderStyle}>
              {tours.map((tour, index) => (
                <div
                  className="tour-card-wrapper"
                  key={index}
                  style={cardStyle}
                >
                  <Link to={`/worldTour/${tour.id}`} className="tour-card-link">
                    <div className="tour-card">
                      <img
                        src={tour.imgSrc}
                        alt={tour.alt}
                        className="card-image"
                      />
                      <div className="card-overlay"></div>
                      <div className="card-content">
                        <h3>{tour.destination}</h3>
                        <p>{tour.description}</p>
                        <div className="card-details">
                          <span className="price">
                            {tour.details.duration} / ${tour.details.price}
                          </span>
                          <Link to={`/worldTour/${tour.id}`} className="details-button">
                            View
                          </Link>
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
          <div className="slider-dots">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <span
                key={idx}
                className={`dot ${currentSlide === idx ? "active" : ""}`}
                onClick={() => setCurrentSlide(idx)}
              ></span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TourSlider;
