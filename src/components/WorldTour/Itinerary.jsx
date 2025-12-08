import React from "react";
import styles from "./worldTour.module.css";

const Itinerary = ({ days }) => {
  return (
    <div id="itinerary-container">
      {days.map((day) => (
        <div className={styles.itineraryDay} key={day.day}>
          <h3>
            {day.day}: {day.title}
          </h3>
          <p>{day.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Itinerary;