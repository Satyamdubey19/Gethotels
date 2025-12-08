const FlightModal = ({ flight, onClose, searchParams }) => {
  if (!flight) return null;

  const flightId = flight._id?.$oid || flight._id;
  const getPrice = () => {
    if (searchParams && searchParams.className) {
      const selectedClass = searchParams.className
        .toLowerCase()
        .replace(" ", "");
      if (flight.pricing[selectedClass]) {
        return flight.pricing[selectedClass];
      }
    }
    return flight.pricing.economy;
  };

  const finalPrice = getPrice();

  const returnDateParam = searchParams.returnDate
    ? `&returnDate=${searchParams.returnDate}`
    : "";

  const bookingUrl =
    `/flightsbook?id=${flightId}` +
    `&tripType=${searchParams.tripType}` +
    `&passengers=${searchParams.passengers}` +
    `&class=${searchParams.className}` +
    `&departureDate=${searchParams.departureDate}` +
    `${returnDateParam}`;

  return (
    <div className="modal-container">
      <div className="modal-content">
        <div className="modal-header">
          <h2 id="modal-title">Your flight to {flight.to.city}</h2>
          <span className="close-button" onClick={onClose}>
            &times;
          </span>
        </div>

        <div className="modal-body">
          <div className="modal-section flight-path">
            <h3 className="modal-section-title">
              Flight to{" "}
              <span id="modal-destination-city">{flight.to.city}</span>
            </h3>

            <div className="flight-leg">
              <p>
                <strong id="modal-departure-time">
                  {flight.departureTime}
                </strong>{" "}
                -
                <span id="modal-departure-airport">
                  {" "}
                  {flight.from.city} Airport ({flight.from.code})
                </span>
              </p>
            </div>

            <div className="flight-journey-details">
              <div className="journey-icon">
                <i className="fa-solid fa-plane"></i>
              </div>
              <div className="journey-airline">
                <img
                  id="modal-airline-logo"
                  src={`/assets/${flight.logoUrl}`}
                  alt={`${flight.airline} Logo`}
                />
                <p id="modal-airline-name">
                  {flight.airline}
                  <br />
                  {flight.flightNumber}
                </p>
              </div>
              <div className="journey-duration">
                <p id="modal-flight-duration">{flight.duration}</p>
              </div>
            </div>

            <div className="flight-leg">
              <p>
                <strong id="modal-arrival-time">{flight.arrivalTime}</strong> -
                <span id="modal-arrival-airport">
                  {" "}
                  {flight.to.city} Airport ({flight.to.code})
                </span>
              </p>
            </div>
          </div>

          <div className="modal-section">
            <h3 className="modal-section-title">Baggage</h3>
            <div id="modal-baggage-info" className="baggage-details">
              <div className="baggage-details-item">
                <i className="fa-solid fa-briefcase"></i>
                <p>{flight.baggage.carryOn}</p>
                <span>Included</span>
              </div>
              <div className="baggage-details-item">
                <i className="fa-solid fa-suitcase-rolling"></i>
                <p>{flight.baggage.checked}</p>
                <span>Included</span>
              </div>
            </div>
          </div>

          <div className="modal-section">
            <h3 className="modal-section-title">Extras you might like</h3>
            <div className="extras-item">
              <i className="fa-solid fa-calendar-days"></i>
              <div>
                <strong>Flexible ticket</strong>
                <p>Date change possible</p>
              </div>
              <span>Available in the next steps</span>
            </div>
            <div className="extras-item">
              <i className="fa-solid fa-shield-halved"></i>
              <div>
                <strong>Travel protection</strong>
                <p>Cover for the unexpected</p>
              </div>
              <span>Available in the next steps</span>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <div className="modal-price-summary">
            <span className="final-price" id="modal-final-price">
              {finalPrice.toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
                minimumFractionDigits: 0,
              })}
            </span>
          </div>
          <a href={bookingUrl} className="continue-button">
            Continue
          </a>
        </div>
      </div>
    </div>
  );
};

export default FlightModal;
