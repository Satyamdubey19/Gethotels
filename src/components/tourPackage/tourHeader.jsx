import React from "react";

const TourHeader = ({ details }) => {
  return (
    <div className="package-title">
      <h1 id="package-title">{details.title}</h1>
      <p id="key-attractions">{details.key_attractions.join(" • ")}</p>
    </div>
  );
};

export default TourHeader;
