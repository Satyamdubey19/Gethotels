import React, { useState, useEffect, useRef } from "react";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";

function SearchForm({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  const checkinRef = useRef(null);
  const checkoutRef = useRef(null);

  useEffect(() => {
    let checkoutPicker = null;

    if (checkinRef.current) {
      flatpickr(checkinRef.current, {
        dateFormat: "Y-m-d",
        minDate: "today",
        placeholder: "Enter Check-in Date",
        onChange: function (selectedDates) {
          if (selectedDates[0] && checkoutPicker) {
            checkoutPicker.set("minDate", selectedDates[0]);
          }
        },
      });
    }

    if (checkoutRef.current) {
      checkoutPicker = flatpickr(checkoutRef.current, {
        dateFormat: "Y-m-d",
        minDate: "today",
        placeholder: "Enter Check-out Date",
      });
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  return (
    <section>
      <div >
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
                placeholder="e.g., Mumbai, Udaipur"
                required
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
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
              </select>
            </div>
            <button type="submit" className="search-btn" id="search-btn">
              <i className="fa-solid fa-search"></i> Search Hotels
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default SearchForm;
