import { useState } from "react";
import styles from "./blog.module.css";

const BlogSlide = ({ blog }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!blog) {
    return <div className={styles.bodyContainer}>Loading....</div>;
  }

  const slides = blog.slideshowImages;
  if (!slides || slides.length === 0) {
    return null;
  }

  const goToNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  const goToPrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className={styles.slideshow}>
      {slides.map((img, index) => (
        <div
          key={index}
          className={`${styles.hotelslide} ${styles.fade || ""}`}
          style={{ display: index === currentIndex ? "block" : "none" }}
        >
          <img
            src={img}
            alt={`Slide ${index + 1}`}
            style={{ width: "100%", objectFit: "cover" }}
          />
        </div>
      ))}

      <button className={styles.prev} onClick={goToPrev}>
        &#10094;
      </button>
      <button className={styles.next} onClick={goToNext}>
        &#10095;
      </button>
    </div>
  );
};

export default BlogSlide;
