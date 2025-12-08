const FlightsResult = ({ flights, searchPerformed, onFlightSelect }) => {
  const getPrice = (pricing) => {
    return pricing.economy.toLocaleString("en-IN");
  };

  const renderResults = () => {
    if (!searchPerformed) {
      return null;
    }

    if (flights.length === 0) {
      return (
        <div className="no-flights-message">
          No flights found for this route or date.
        </div>
      );
    }

    return flights.map((flight) => (
      <div className="flight-card" key={flight.id}>
        <div className="airline-details">
          <img
            src={`/assets/${flight.logoUrl}`}
            alt={`${flight.airline} Logo`}
            className="airline-logo"
            S
          />
          <div className="airline-name">
            <strong>{flight.airline}</strong>
            {flight.flightNumber}
          </div>
        </div>
        <div className="flight-info">
          <div className="time-details">
            <div className="time">{flight.departureTime}</div>
            <div className="airport-code">{flight.from.code}</div>
          </div>
          <div className="duration-details">
            {flight.duration}
            <div className="duration-line"></div>
            {flight.stops}
          </div>
          <div className="time-details">
            <div className="time">{flight.arrivalTime}</div>
            <div className="airport-code">{flight.to.code}</div>
          </div>
        </div>
        <div className="price-details">
          <div className="price">₹{getPrice(flight.pricing)}</div>
          <button
            className="select-button"
            onClick={() => onFlightSelect(flight)}
          >
            Select
          </button>
        </div>
      </div>
    ));
  };

  return (
    <section className="result-section">
      <h2 className="flight-results-header" id="results-header">
        {searchPerformed && flights.length > 0 ? "Available Flights" : ""}
      </h2>
      <div className="cardContainer" id="container">
        {renderResults()}
      </div>
    </section>
  );
};
export default FlightsResult;
