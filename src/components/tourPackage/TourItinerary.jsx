import React from "react";

const TourItinerary = ({ itinerary }) => {
  return (
    <div className="content-card">
      <h2>Day-by-Day Itinerary</h2>
      <div className="itinerary" id="itinerary-container">
        {itinerary.map((day, index) => (
          <div key={index} className="itinerary-day">
            <h3>
              Day {day.day}: {day.title}
            </h3>
            <p>{day.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TourItinerary;
