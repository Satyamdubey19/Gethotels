import React, { useState, useEffect, useRef } from "react";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";

const SearchSection = ({ initialSearchTerm, onSearch }) => {
  const [destination, setDestination] = useState(initialSearchTerm);

  const checkinRef = useRef(null);
  const checkoutRef = useRef(null);

  useEffect(() => {
    setDestination(initialSearchTerm);
  }, [initialSearchTerm]);

  useEffect(() => {
    const checkinPicker = flatpickr(checkinRef.current, {
      dateFormat: "Y-m-d",
      minDate: "today",
      placeholder: "Enter Check-in Date",
      onChange: function (selectedDates) {
        if (selectedDates[0]) {
          checkoutPicker.set("minDate", selectedDates[0]);
        }
      },
    });

    const checkoutPicker = flatpickr(checkoutRef.current, {
      dateFormat: "Y-m-d",
      minDate: "today",
      placeholder: "Enter Check-out Date",
    });

    // Cleanup on unmount
    return () => {
      checkinPicker.destroy();
      checkoutPicker.destroy();
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(destination);
  };

  return (
    <div className="search-section">
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="destination">
            <i className="fa-solid fa-location-dot"></i> Destination
          </label>
          <input
            type="text"
            id="searchBar"
            className="form-input"
            placeholder="e.g., Mussoorie"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="checkin">
            <i className="fa-solid fa-calendar"></i> Check-in
          </label>
          <input
            type="date"
            id="checkin"
            className="form-input"
            ref={checkinRef}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="checkout">
            <i className="fa-solid fa-calendar"></i> Check-out
          </label>
          <input
            type="date"
            id="checkout"
            className="form-input"
            ref={checkoutRef}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="guests">
            <i className="fa-solid fa-user"></i> Guests
          </label>
          <select id="guests" className="form-input" defaultValue="2">
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5+">5+ Guests</option>
          </select>
        </div>
        <button type="submit" className="search-btn" id="search-btn">
          <i className="fa-solid fa-search"></i> Search
        </button>
      </form>
    </div>
  );
};

export default SearchSection;
