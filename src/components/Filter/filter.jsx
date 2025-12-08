import React, { useState, useEffect } from "react";
import "./../Hotels/hotels.css";

const Filter = ({ filters, onFilterChange, onClearFilters }) => {
  const [isFilterVisible, setIsFilterVisible] = useState(true);

  const [price, setPrice] = useState(filters.price);

  useEffect(() => {
    const handler = setTimeout(() => {
      onFilterChange("price", price);
    }, 300); // 300ms delay

    return () => {
      clearTimeout(handler);
    };
  }, [price]);

  useEffect(() => {
    setPrice(filters.price);
  }, [filters.price]);

  const handleCheckboxChange = (filterName, value) => {
    const currentValues = filters[filterName] || [];
    const newValues = currentValues.includes(value)
      ? currentValues.filter((item) => item !== value)
      : [...currentValues, value];
    onFilterChange(filterName, newValues);
  };

  const handleRadioChange = (e) => {
    onFilterChange("guestRating", parseInt(e.target.value));
  };

  const toggleFilters = () => {
    setIsFilterVisible(!isFilterVisible);
  };

  return (
    <aside className="filters-container">
      <button className="filter-toggle" onClick={toggleFilters}>
        <span>
          <i className="fa-solid fa-filter"></i> Filters
        </span>
        <i
          className="fa-solid fa-chevron-down"
          style={{
            transform: isFilterVisible ? "rotate(180deg)" : "rotate(0deg)",
          }}
        ></i>
      </button>

      <div className={`filters-content ${isFilterVisible ? "show" : ""}`}>
        <h2 className="filters-title">Filter Results</h2>

        <div className="filter-group">
          <h3 className="filter-group-title">
            <i className="fa-solid fa-indian-rupee-sign"></i> Price per night
          </h3>
          <div className="price-range-container">
            <input
              type="range"
              className="price-slider"
              min="2000"
              max="25000"
              value={price}
              id="priceRange"
              onChange={(e) => setPrice(parseInt(e.target.value))}
            />
            <div className="price-display">
              ₹2,000 - ₹<span id="priceValue">{price.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="filter-group">
          <h3 className="filter-group-title">
            <i className="fa-solid fa-star"></i> Star Rating
          </h3>
          {[5, 4, 3, 0].map((rating) => (
            <div className="filter-option" key={rating}>
              <input
                type="checkbox"
                id={`${rating}star`}
                name="rating"
                value={rating}
                checked={filters.ratings.includes(rating)}
                onChange={() => handleCheckboxChange("ratings", rating)}
              />
              <label htmlFor={`${rating}star`}>
                {rating === 0 ? "Unrated" : `${rating} Stars`}
              </label>
            </div>
          ))}
        </div>

        <div className="filter-group">
          <h3 className="filter-group-title">
            <i className="fa-solid fa-building"></i> Property Type
          </h3>
          {["hotel", "resort", "apartment", "villa"].map((type) => (
            <div className="filter-option" key={type}>
              <input
                type="checkbox"
                id={type}
                name="property"
                value={type}
                checked={filters.properties.includes(type)}
                onChange={() => handleCheckboxChange("properties", type)}
              />
              <label htmlFor={type}>
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </label>
            </div>
          ))}
        </div>

        <div className="filter-group">
          <h3 className="filter-group-title">
            <i className="fa-solid fa-wifi"></i> Amenities
          </h3>
          {[
            { value: "wifi", label: "Free Wi-Fi" },
            { value: "pool", label: "Swimming Pool" },
            { value: "parking", label: "Free Parking" },
            { value: "restaurant", label: "Restaurant" },
            { value: "spa", label: "Spa" },
            { value: "gym", label: "Fitness Center" },
          ].map((amenity) => (
            <div className="filter-option" key={amenity.value}>
              <input
                type="checkbox"
                id={amenity.value}
                name="amenities"
                value={amenity.value}
                checked={filters.amenities.includes(amenity.value)}
                onChange={() =>
                  handleCheckboxChange("amenities", amenity.value)
                }
              />
              <label htmlFor={amenity.value}>{amenity.label}</label>
            </div>
          ))}
        </div>

        <div className="filter-group">
          <h3 className="filter-group-title">
            <i className="fa-solid fa-thumbs-up"></i> Guest Rating
          </h3>
          {[
            { value: "9", label: "Excellent: 9.0+" },
            { value: "8", label: "Very Good: 8.0+" },
            { value: "7", label: "Good: 7.0+" },
            { value: "0", label: "Any Rating" },
          ].map((rating) => (
            <div className="filter-option" key={rating.value}>
              <input
                type="radio"
                id={`guestRating-${rating.value}`}
                name="guestRating"
                value={rating.value}
                checked={filters.guestRating === parseInt(rating.value)}
                onChange={handleRadioChange}
              />
              <label htmlFor={`guestRating-${rating.value}`}>
                {rating.label}
              </label>
            </div>
          ))}
        </div>

        <div className="filter-actions">
          <button className="clear-filters-btn" onClick={onClearFilters}>
            <i className="fa-solid fa-times"></i> Clear All
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Filter;
