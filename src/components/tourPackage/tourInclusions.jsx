import React from "react";

const TourInclusions = ({ details }) => {
  return (
    <div className="inclusions-grid">
      <div className="content-card">
        <h3 className="text-green">What's Included</h3>
        <ul id="inclusions-list">
          {details.inclusions.map((item, index) => (
            <li key={index}>
              <i className="fas fa-check-circle text-green"></i>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="content-card">
        <h3 className="text-red">What's Not Included</h3>
        <ul id="exclusions-list">
          {details.exclusions.map((item, index) => (
            <li key={index}>
              <i className="fas fa-times-circle text-red"></i>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TourInclusions;
