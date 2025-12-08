import  { useState, useEffect, useRef } from "react";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css"; 

function SearchSection({ onSearch, locationError }) {
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  
  const datePickerRef = useRef(null);

  useEffect(() => {
    if (!datePickerRef.current) return;

    const fp = flatpickr(datePickerRef.current, {
      wrap: true, 
      altInput: true,
      altFormat: "F j, Y", 
      dateFormat: "Y-m-d", 
      minDate: "today",
      onChange: (selectedDates, dateStr) => {
        setDate(dateStr);
      },
    });

    return () => {
      fp.destroy();
    };
  }, []); 

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(location, date); 
  };

  return (
    <section className="search-section container">
      <form className="search-grid" onSubmit={handleSubmit}> 
        <div className="form-group search-col-span-2">
          <label htmlFor="location-search">Location</label>
          <input
            type="text"
            id="location-search"
            placeholder="e.g., Paradise Island"
            className={`form-control ${locationError ? "is-invalid" : ""}`}
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
          {locationError && (
            <p className="error-message" id="location-error" style={{ display: "block" }}>
              {locationError}
            </p> 
          )}
        </div>
        
        <div className="form-group">
          <label htmlFor="travel-date">Date of Travel</label>
          <div className="date-picker-wrapper" ref={datePickerRef}>
            <input
              type="text"
              id="travel-date"
              className="form-control"
              placeholder="Select a date"
              data-input 
            />
            <a className="input-button" data-toggle> 
              <i className="fa-solid fa-calendar-days"></i>
            </a>
          </div>
        </div>
        
        <button type="submit" id="search-button" className="btn-primary">
          Search
        </button> 
      </form>
    </section>
  );
}

export default SearchSection;