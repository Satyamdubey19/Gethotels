import React from "react";
import HotelGrid from "./HotelGrid";

const ResultsSection = ({ hotels, cityName, onSortChange, showSaveAlert, showMapAlert }) => {
  return (
    <div className="results-section">
      <div className="results-header">
        <div className="results-count">
          <strong>{hotels.length} hotels</strong> found in {cityName}
        </div>
        <select className="sort-dropdown" onChange={(e) => onSortChange(e.target.value)}>
          <option value="recommended">Recommended</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Guest Rating</option>
        </select>
      </div>

      <HotelGrid 
        hotels={hotels} 
        showSaveAlert={showSaveAlert} 
        showMapAlert={showMapAlert}
      />
    </div>
  );
};

export default ResultsSection;