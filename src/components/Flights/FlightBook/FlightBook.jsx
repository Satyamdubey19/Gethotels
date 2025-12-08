import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { getAllFight } from "../../../api/flightapi";

import "./flightsbook.css";
import Calendar from "react-calendar";
import "../../calendar.css";

import { getCurrentUser } from "../../../api/profileapi";

const formatDate = (date) => {
  if (!date) return "";
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const day = date.getDate().toString().padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getPriceDetails = (flight, selectedClass) => {
  const cls = selectedClass.toLowerCase().trim();
  const base =
    cls === "business"
      ? flight.pricing.business
      : cls === "first"
      ? flight.pricing.first
      : flight.pricing.economy;

  const taxes = 2599;
  const total = base + taxes;

  return {
    baseFare: base.toFixed(2),
    taxes: taxes.toFixed(2),
    total: total.toFixed(2),
    classNameLabel:
      cls === "business" ? "Business" : cls === "first" ? "First" : "Economy",
  };
};

const FlightBook = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [flight, setFlight] = useState(null);
  const [searchParams, setSearchParams] = useState(null);
  const [priceDetails, setPriceDetails] = useState(null);
  const [selectedClass, setSelectedClass] = useState("Economy");

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showDobCalendar, setShowDobCalendar] = useState(false);
  const [showPassportExpiryCalendar, setShowPassportExpiryCalendar] =
    useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    dob: "",
    nationality: "",
    email: "",
    phone: "",
    passportNumber: "",
    passportExpiry: "",
  });

  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    async function loadUser() {
      try {
        const res = await getCurrentUser();
        const user = res.data;

        if (user && user.id) {
          setIsUserLoggedIn(true);
          setCurrentUser(user);

          setFormData((prev) => ({
            ...prev,
            email: user.email || "",
            phone: user.phone || "",
          }));
        } else {
          setIsUserLoggedIn(false);
        }
      } catch (err) {
        console.log("User not logged in or token invalid");
        setIsUserLoggedIn(false);
      }
    }

    loadUser();
  }, []);

  const toggleDobCalendar = () => {
    setShowDobCalendar(!showDobCalendar);
    setShowPassportExpiryCalendar(false);
  };

  const togglePassportExpiryCalendar = () => {
    setShowPassportExpiryCalendar(!showPassportExpiryCalendar);
    setShowDobCalendar(false);
  };

  const handleDobChange = (date) => {
    setFormData((prev) => ({ ...prev, dob: formatDate(date) }));
    setShowDobCalendar(false);
  };

  const handlePassportExpiryChange = (date) => {
    setFormData((prev) => ({ ...prev, passportExpiry: formatDate(date) }));
    setShowPassportExpiryCalendar(false);
  };

  const handleChangeInput = (e) => {
    const { name, value } = e.target;
    setFormData((p) => ({ ...p, [name]: value }));
  };

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);

    const mongoId = queryParams.get("id");
    console.log(mongoId);
    const classFromUrl = queryParams.get("class") || "Economy";

    const params = {
      id: mongoId,
      tripType: queryParams.get("tripType"),
      passengers: queryParams.get("passengers"),
      className: classFromUrl,
      departureDate: queryParams.get("departureDate"),
      returnDate: queryParams.get("returnDate"),
    };

    setSelectedClass(classFromUrl);
    setSearchParams(params);

    if (!mongoId) {
      setError("Invalid or missing flight ID.");
      setLoading(false);
      return;
    }

    async function fetchFlight() {
      try {
        const res = await getAllFight();
        const allFlights = res.data;

        console.log("➡ All Flights from DB:", allFlights);

        const foundFlight = allFlights.find(
          (f) =>
            f._id === mongoId || f.id === mongoId || f._id?.$oid === mongoId
        );

        if (!foundFlight) {
          setError("Flight not found.");
          setLoading(false);
          return;
        }

        setFlight(foundFlight);
        setPriceDetails(getPriceDetails(foundFlight, classFromUrl));
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch flight from server.");
        setLoading(false);
      }
    }

    fetchFlight();
  }, [location.search]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isUserLoggedIn || !currentUser || !currentUser.id) {
      alert("Please login to continue");
      navigate("/SignIn");
      return;
    }

    if (!formData.firstName || !formData.lastName || !formData.email) {
      alert("Please fill all required fields.");
      return;
    }

    const BookingDetails = {
      flightId: flight._id?.$oid || flight._id,
      tripType: searchParams.tripType,
      passengers: searchParams.passengers,
      className: searchParams.className,
      departureDate: searchParams.departureDate,
      returnDate: searchParams.returnDate,
      price: priceDetails,
      passenger: formData,
    };

    navigate("/flightPayment", { state: { booking: BookingDetails } });
  };

  if (loading) return <div className="loading">Loading booking details...</div>;

  if (error) return <div className="error">{error}</div>;

  return (
    <>
      <div className="flights-bookbody-container">
        <header className="flights-book-page-header">
          <h1>Confirm Your Booking</h1>
          <p>Review your flight details and passenger information below.</p>
        </header>

        <main className="booking-grid">
          <section className="flight-summary-card">
            <h2>Your Flight</h2>

            <div className="flight-info">
              <div className="flight-path">
                <div className="departure">
                  <span className="airport-code">{flight.from.code}</span>
                  <span className="city">{flight.from.city}</span>
                </div>

                <div className="flight-image">
                  <img src="/assets/img/airplane.png" alt="flight" />
                </div>

                {searchParams.tripType === "Round trip" && (
                  <div className="flight-image return-flight">
                    <img src="/assets/img/airplane.png" alt="return" />
                  </div>
                )}

                <div className="arrival">
                  <span className="airport-code">{flight.to.code}</span>
                  <span className="city">{flight.to.city}</span>
                </div>
              </div>

              <div className="flight-time">
                <p>
                  <strong>Departure:</strong> {searchParams.departureDate}
                </p>

                {searchParams.returnDate && (
                  <p>
                    <strong>Return:</strong> {searchParams.returnDate}
                  </p>
                )}

                <p>
                  <strong>Flight:</strong> {flight.flightNumber} (
                  {flight.airline})
                </p>
              </div>
            </div>

            {/* CLASS SELECTOR */}
            <div className="class-selector">
              <h3>Select Class</h3>

              <div className="class-options">
                {["Economy", "Business", "First"].map((cls) => (
                  <div className="option" key={cls}>
                    <input
                      type="radio"
                      id={cls}
                      name="flight-class"
                      value={cls}
                      checked={selectedClass === cls}
                      onChange={(e) => {
                        setSelectedClass(e.target.value);
                        setPriceDetails(
                          getPriceDetails(flight, e.target.value)
                        );
                      }}
                    />
                    <label htmlFor={cls}>{cls}</label>
                  </div>
                ))}
              </div>
            </div>

            {/* PRICE DETAILS */}
            <div className="price-details">
              <h3>Price Summary</h3>

              <div className="price-breakdown">
                <div className="price-row">
                  <span>Base Fare ({priceDetails.classNameLabel})</span>
                  <span>₹{priceDetails.baseFare}</span>
                </div>
                <div className="price-row">
                  <span>Taxes & Fees</span>
                  <span>₹{priceDetails.taxes}</span>
                </div>
                <div className="price-total">
                  <span>Total Price</span>
                  <span className="price">₹{priceDetails.total}</span>
                </div>
              </div>
            </div>
          </section>

          {/* PASSENGER FORM */}
          <section className="user-details-card">
            <h2>Passenger Information</h2>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChangeInput}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChangeInput}
                    required
                  />
                </div>
              </div>

              <div className="form-group gender-group">
                <label>Gender</label>
                <div className="gender-options">
                  {["male", "female", "other"].map((g) => (
                    <React.Fragment key={g}>
                      <input
                        type="radio"
                        name="gender"
                        value={g}
                        checked={formData.gender === g}
                        onChange={handleChangeInput}
                      />
                      <label>{g}</label>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group date-picker-group">
                  <label>Date of Birth</label>
                  <input
                    type="text"
                    name="dob"
                    value={formData.dob}
                    readOnly
                    onClick={toggleDobCalendar}
                  />

                  {showDobCalendar && (
                    <div className="calendar-popover">
                      <Calendar
                        onChange={handleDobChange}
                        value={
                          formData.dob ? new Date(formData.dob) : new Date()
                        }
                      />
                    </div>
                  )}
                </div>

                <div className="form-group">
                  <label>Nationality</label>
                  <input
                    name="nationality"
                    value={formData.nationality}
                    onChange={handleChangeInput}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChangeInput}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChangeInput}
                    required
                  />
                </div>
              </div>

              {/* OPTIONAL PASSPORT DETAILS */}
              <h3 className="optional-heading">
                Optional (International Travel)
              </h3>

              <div className="form-row">
                <div className="form-group">
                  <label>Passport Number</label>
                  <input
                    name="passportNumber"
                    value={formData.passportNumber}
                    onChange={handleChangeInput}
                  />
                </div>

                <div className="form-group date-picker-group">
                  <label>Passport Expiry</label>
                  <input
                    type="text"
                    name="passportExpiry"
                    readOnly
                    value={formData.passportExpiry}
                    onClick={togglePassportExpiryCalendar}
                  />

                  {showPassportExpiryCalendar && (
                    <div className="calendar-popover">
                      <Calendar
                        onChange={handlePassportExpiryChange}
                        value={
                          formData.passportExpiry
                            ? new Date(formData.passportExpiry)
                            : new Date()
                        }
                      />
                    </div>
                  )}
                </div>
              </div>

              <button type="submit" className="btn-confirm">
                Confirm & Pay
              </button>
            </form>
          </section>
        </main>
      </div>
    </>
  );
};

export default FlightBook;
