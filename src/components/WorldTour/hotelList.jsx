import React from "react";
import styles from "./worldTour.module.css";

const StarRating = ({ rating }) => {
  const fullStars = Array(Math.floor(rating)).fill(
    <i className="fa-solid fa-star"></i>
  );
  const emptyStars = Array(5 - Math.floor(rating)).fill(
    <i className="fa-regular fa-star"></i>
  );
  return (
    <div className={styles.rating}>
      {fullStars.map((star, i) => React.cloneElement(star, { key: `f${i}` }))}
      {emptyStars.map((star, i) => React.cloneElement(star, { key: `e${i}` }))}
    </div>
  );
};

const HotelList = ({ hotels }) => {
  return (
    <div className={styles.hotelList}>
      {hotels.map((hotel) => (
        <div className={styles.hotelCard} key={hotel.name}>
          <img src={hotel.image} alt={hotel.name} />
          <div className={styles.hotelInfo}>
            <h4>{hotel.name}</h4>
            <StarRating rating={hotel.rating} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default HotelList;
