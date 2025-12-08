import { useState } from "react";
import Calendar from "react-calendar";
import "../calendar.css";

const formatDate = (date) => {
  if (!date) return "";
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const FlightsSearchForm = ({ flightsData, onSearch }) => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [departureDate, setDepartureDate] = useState(new Date());
  const [returnDate, setReturnDate] = useState(new Date());
  const [passengers, setPassengers] = useState(1);
  const [className, setClassName] = useState("Economy");
  const [tripType, setTripType] = useState("Round trip");

  const [showDepartureCalendar, setShowDepartureCalendar] = useState(false);
  const [showReturnCalendar, setShowReturnCalendar] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const searchParams = {
      from,
      to,
      departureDate: formatDate(departureDate),
      passengers,
      className,
      tripType,
    };
    if (tripType === "Round trip") {
      searchParams.returnDate = formatDate(returnDate);
    }
    onSearch(searchParams);
  };

  const handleDepartureDateChange = (date) => {
    setDepartureDate(date);
    setShowDepartureCalendar(false); 
  };

  const handleReturnDateChange = (date) => {
    setReturnDate(date);
    setShowReturnCalendar(false); 
  };

  const toggleDepartureCalendar = () => {
    setShowDepartureCalendar(!showDepartureCalendar);
    setShowReturnCalendar(false); 
  };

  const toggleReturnCalendar = () => {
    setShowReturnCalendar(!showReturnCalendar);
    setShowDepartureCalendar(false); 
  };

  return (
    <div className="container" id="search-form-container">
      <div className="details">
        <div className="title">
          <img src="/assets/img/plane.gif" alt="Plane animation" />
          <p>Search Flights</p>
        </div>
        <div className="trips">
          <span
            className={`trips-options toggle-btn ${
              tripType === "Round trip" ? "active" : ""
            }`}
            onClick={() => setTripType("Round trip")}
          >
            Round trip
          </span>
          <span
            className={`trips-options toggle-btn ${
              tripType === "One way" ? "active" : ""
            }`}
            onClick={() => setTripType("One way")}
          >
            One way
          </span>
        </div>
        <div className="form-container">
          <form action="" onSubmit={handleSubmit}>
            <div className="location">
              <div className="form-group">
                <label htmlFor="from">From</label>
                <input
                  type="text"
                  id="from"
                  name="from"
                  placeholder="City or airport code"
                  required
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="to">To</label>
                <input
                  type="text"
                  id="to"
                  name="to"
                  placeholder="City or airport code"
                  required
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                />
              </div>
            </div>

            <div className="dates">
              <div
                className="form-group date-picker-group"
                id="departure-date-group"
              >
                <label htmlFor="departure-date">Departure Date</label>
                <input
                  type="text"
                  id="departure-date"
                  name="departure-date"
                  value={formatDate(departureDate)}
                  onClick={toggleDepartureCalendar}
                  readOnly 
                  placeholder="Select a date"
                />
                {showDepartureCalendar && (
                  <div className="calendar-popover">
                    <Calendar
                      onChange={handleDepartureDateChange}
                      value={departureDate}
                    />
                  </div>
                )}
              </div>

              <div
                className={`form-group date-picker-group ${
                  tripType === "One way" ? "disabled" : ""
                }`}
                id="return-date-group"
              >
                <label htmlFor="return-date">Return Date</label>
                <input
                  type="text"
                  id="return-date"
                  name="return-date"
                  value={formatDate(returnDate)}
                  onClick={toggleReturnCalendar}
                  readOnly
                  disabled={tripType === "One way"}
                  placeholder="Select a date"
                />
                {showReturnCalendar && (
                  <div className="calendar-popover">
                    <Calendar
                      onChange={handleReturnDateChange}
                      value={returnDate}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="passenger-className">
              <div className="form-group">
                <label htmlFor="passenger-count">Passengers</label>
                <input
                  type="number"
                  id="passenger-count"
                  name="passenger-count"
                  placeholder="Number of travelers"
                  min="1"
                  required
                  value={passengers}
                  onChange={(e) => setPassengers(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="className-selection">Class</label>
                <select
                  name="className"
                  id="className-selection"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                >
                  <option value="Economy">Economy</option>
                  <option value="Premium Economy">Premium Economy</option>
                  <option value="Business">Business</option>
                  <option value="First Class">First Class</option>
                </select>
              </div>
            </div>

            <div className="search-button-container">
              <button type="submit">Search</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
export default FlightsSearchForm;
