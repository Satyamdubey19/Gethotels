import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../../api/profileapi";
import { createBooking } from "../../api/createBooking";

const MainGrid = ({ currentStep, setCurrentStep, bookingDetails }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    age: "",
    email: "",
    paymentMethod: "card",
    upiId: "",
    cardNumber: "",
    expiryDate: "",
    securityCode: "",
  });

  const [errors, setErrors] = useState({});

  const checkIn = new Date(bookingDetails.checkIn);
  const checkOut = new Date(bookingDetails.checkOut);
  const timeDiff = checkOut - checkIn;
  const nights = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
  const basePrice = bookingDetails.pricePerNight * nights;
  const taxes = 500;
  const totalPrice = basePrice + taxes;

  const patterns = {
    name: /^[A-Za-z\s]+$/,
    phone: /^\d{10}$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    age: /^(1[89]|[2-9]\d)$/,
    upiId: /^[\w.-]+@[\w.-]+$/,
    cardNumber: /^\d{16}$/,
    expiryDate: /^(0[1-9]|1[0-2])\/\d{2}$/,
    securityCode: /^\d{3,4}$/,
  };

  const validateStep = (step) => {
    let newErrors = {};
    let isValid = true;

    if (step === 2) {
      if (!patterns.name.test(formData.firstName.trim())) {
        newErrors.firstName = "Enter a valid first name (letters only)";
        isValid = false;
      }
      if (!patterns.name.test(formData.lastName.trim())) {
        newErrors.lastName = "Enter a valid last name (letters only)";
        isValid = false;
      }
      if (!patterns.phone.test(formData.phone.replace(/\D/g, ""))) {
        newErrors.phone = "Enter a valid 10-digit phone number";
        isValid = false;
      }
      if (!patterns.email.test(formData.email)) {
        newErrors.email = "Enter a valid email address";
        isValid = false;
      }
      if (!formData.age || parseInt(formData.age) < 18) {
        newErrors.age = "You must be at least 18 years old";
        isValid = false;
      }
    }

    if (step === 3) {
      if (formData.paymentMethod === "upi") {
        if (!patterns.upiId.test(formData.upiId)) {
          newErrors.upiId = "Enter a valid UPI ID";
          isValid = false;
        }
      } else if (formData.paymentMethod === "card") {
        const cleanCardNum = formData.cardNumber.replace(/\s/g, "");
        if (!patterns.cardNumber.test(cleanCardNum)) {
          newErrors.cardNumber = "Enter a valid 16-digit card number";
          isValid = false;
        }
        if (!patterns.expiryDate.test(formData.expiryDate)) {
          newErrors.expiryDate = "Enter valid expiry (MM/YY)";
          isValid = false;
        }
        if (!patterns.securityCode.test(formData.securityCode)) {
          newErrors.securityCode = "Enter valid CVV";
          isValid = false;
        }
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < 3) {
        setCurrentStep(currentStep + 1);
      } else {
        handleFinalSubmit();
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinalSubmit = async () => {
    const loggedInUser = await getCurrentUser();
    if (!loggedInUser) {
      navigate("/login");
      return;
    }

    const finalBooking = {
      hotelId: bookingDetails.hotelId,
      hotelName: bookingDetails.hotelName,
      hotelLocation: bookingDetails.hotelLocation,
      hotelImage: bookingDetails.hotelImage,

      roomType: bookingDetails.roomType,
      pricePerNight: bookingDetails.pricePerNight,
      numberOfRooms: 1,
      numberOfGuests: Number(bookingDetails.guests),
      typeOfAccommodation: "Hotel",

      checkIn: bookingDetails.checkIn,
      checkOut: bookingDetails.checkOut,
      totalNights: nights,
      totalPrice: basePrice + taxes,
      taxes: taxes,

      contact: {
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        email: formData.email,
        age: Number(formData.age),
      },

      payment: {
        method: formData.paymentMethod,
        status:
          formData.paymentMethod === "hotel"
            ? "Pending (Pay at Hotel)"
            : "Paid",
      },
    };

    try {
      const saved = await createBooking(finalBooking);

      alert("Payment Successful! Booking has been saved.");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Failed to save booking");
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const errorStyle = {
    color: "#dc3545",
    fontSize: "0.875rem",
    marginTop: "0.25rem",
    display: "block",
  };

  return (
    <div className="main-grid">
      <div className="form-card">
        <form id="bookingForm">
          <div id="step-1" className={currentStep === 1 ? "" : "hidden"}>
            <div className="form-section-header">
              <span>1</span> Review Your Selection
            </div>
            <div className="form-group">
              <label>Your Selected Hotel</label>
              <div className="static-hotel-info">
                <h3 style={{ margin: 0, fontSize: "1.2rem" }}>
                  {bookingDetails.name}
                </h3>
                <p style={{ margin: "4px 0 0", color: "var(--text-muted)" }}>
                  {bookingDetails.location} - {bookingDetails.roomType}
                </p>
              </div>
            </div>

            <div className="input-grid">
              <div className="form-group">
                <label>Check-in Date</label>
                <p className="static-info">{bookingDetails.checkIn}</p>
              </div>
              <div className="form-group">
                <label>Check-out Date</label>
                <p className="static-info">{bookingDetails.checkOut}</p>
              </div>
            </div>
            <div className="form-group">
              <label>Guests</label>
              <p className="static-info">{bookingDetails.guests} Guests</p>
            </div>
          </div>

          <div id="step-2" className={currentStep === 2 ? "" : "hidden"}>
            <div className="form-section-header">
              <span>2</span> Contact Information
            </div>
            <div className="input-grid">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  className="booking-input"
                  placeholder="Virat"
                  value={formData.firstName}
                  onChange={handleChange}
                  style={errors.firstName ? { borderColor: "#dc3545" } : {}}
                  required
                />
                {errors.firstName && (
                  <span style={errorStyle}>{errors.firstName}</span>
                )}
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  className="booking-input"
                  placeholder="Kohli"
                  value={formData.lastName}
                  onChange={handleChange}
                  style={errors.lastName ? { borderColor: "#dc3545" } : {}}
                  required
                />
                {errors.lastName && (
                  <span style={errorStyle}>{errors.lastName}</span>
                )}
              </div>
            </div>
            <div className="input-grid">
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  className="booking-input"
                  name="phone"
                  placeholder="(+91) 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  style={errors.phone ? { borderColor: "#dc3545" } : {}}
                  required
                />
                {errors.phone && <span style={errorStyle}>{errors.phone}</span>}
              </div>
              <div className="form-group">
                <label htmlFor="age">Age</label>
                <input
                  type="number"
                  id="age"
                  className="booking-input"
                  name="age"
                  min="18"
                  placeholder="36"
                  value={formData.age}
                  onChange={handleChange}
                  style={errors.age ? { borderColor: "#dc3545" } : {}}
                  required
                />
                {errors.age && <span style={errorStyle}>{errors.age}</span>}
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                className="booking-input"
                name="email"
                placeholder="virat.kohli@example.com"
                value={formData.email}
                onChange={handleChange}
                style={errors.email ? { borderColor: "#dc3545" } : {}}
                required
              />
              {errors.email && <span style={errorStyle}>{errors.email}</span>}
            </div>
          </div>

          <div id="step-3" className={currentStep === 3 ? "" : "hidden"}>
            <div className="form-section-header">
              <span>3</span> Secure Payment
            </div>
            <div className="payment-options">
              <p
                style={{
                  fontWeight: 500,
                  marginBottom: "var(--spacing-md)",
                }}
              >
                Choose a payment method:
              </p>
              <div className="payment-option">
                <label>
                  <input
                    type="radio"
                    className="booking-input"
                    name="paymentMethod"
                    value="hotel"
                    checked={formData.paymentMethod === "hotel"}
                    onChange={handleChange}
                  />
                  <span>Pay at Hotel</span>
                </label>
              </div>
              <div className="payment-option">
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    className="booking-input"
                    value="upi"
                    checked={formData.paymentMethod === "upi"}
                    onChange={handleChange}
                  />
                  <span>UPI</span>
                </label>
              </div>
              <div className="payment-option">
                <label>
                  <input
                    type="radio"
                    className="booking-input"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === "card"}
                    onChange={handleChange}
                  />
                  <span>Credit / Debit Card</span>
                </label>
              </div>
            </div>

            <div
              id="payment-details"
              style={{ marginTop: "var(--spacing-lg)" }}
            >
              {formData.paymentMethod === "upi" && (
                <div id="upi-form">
                  <div className="form-group">
                    <label htmlFor="upiId">UPI ID</label>
                    <input
                      type="text"
                      id="upiId"
                      name="upiId"
                      className="booking-input"
                      placeholder="yourname@bank"
                      value={formData.upiId}
                      onChange={handleChange}
                      style={errors.upiId ? { borderColor: "#dc3545" } : {}}
                    />
                    {errors.upiId && (
                      <span style={errorStyle}>{errors.upiId}</span>
                    )}
                  </div>
                </div>
              )}

              {formData.paymentMethod === "card" && (
                <div id="card-form">
                  <div className="form-group">
                    <label htmlFor="cardNumber">Card Number</label>
                    <input
                      type="text"
                      className="booking-input"
                      id="cardNumber"
                      name="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      maxLength="19"
                      value={formData.cardNumber}
                      onChange={handleChange}
                      style={
                        errors.cardNumber ? { borderColor: "#dc3545" } : {}
                      }
                    />
                    {errors.cardNumber && (
                      <span style={errorStyle}>{errors.cardNumber}</span>
                    )}
                  </div>
                  <div className="input-grid">
                    <div className="form-group">
                      <label htmlFor="expiryDate">Expiry Date</label>
                      <input
                        type="text"
                        id="expiryDate"
                        name="expiryDate"
                        className="booking-input"
                        placeholder="MM/YY"
                        value={formData.expiryDate}
                        onChange={handleChange}
                        style={
                          errors.expiryDate ? { borderColor: "#dc3545" } : {}
                        }
                      />
                      {errors.expiryDate && (
                        <span style={errorStyle}>{errors.expiryDate}</span>
                      )}
                    </div>
                    <div className="form-group">
                      <label htmlFor="securityCode">CVV</label>
                      <input
                        type="password"
                        id="securityCode"
                        name="securityCode"
                        className="booking-input"
                        placeholder="123"
                        maxLength="4"
                        value={formData.securityCode}
                        onChange={handleChange}
                        style={
                          errors.securityCode ? { borderColor: "#dc3545" } : {}
                        }
                      />
                      {errors.securityCode && (
                        <span style={errorStyle}>{errors.securityCode}</span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </form>

        <div className="button-group" style={{ marginTop: "1.5rem" }}>
          <button
            type="button"
            className={`btn btn-secondary ${currentStep === 1 ? "hidden" : ""}`}
            onClick={handleBack}
          >
            Back
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleNext}
          >
            {currentStep === 3 ? "Confirm Booking" : "Continue"}
          </button>
        </div>
      </div>

      <div className="summary-card">
        <h2>Booking Summary</h2>
        <div id="summary-details" className="summary-details">
          <div>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 600 }}>
              {bookingDetails.name}
            </h3>
            <p style={{ color: "var(--text-light)" }}>
              {bookingDetails.roomType}, {bookingDetails.guests} Guests
            </p>
          </div>
          <div
            style={{
              borderTop: "1px solid #eee",
              borderBottom: "1px solid #eee",
              padding: "var(--spacing-md) 0",
              margin: "var(--spacing-md) 0",
            }}
          >
            <div className="row">
              <span>Check-in:</span>
              <span style={{ fontWeight: 500 }}>{bookingDetails.checkIn}</span>
            </div>
            <div className="row">
              <span>Check-out:</span>
              <span style={{ fontWeight: 500 }}>{bookingDetails.checkOut}</span>
            </div>
            <div className="row">
              <span>Total Nights:</span>
              <span style={{ fontWeight: 500 }}>{nights}</span>
            </div>
          </div>
          <div>
            <div className="row">
              <span>Price per night:</span>
              <span>{formatPrice(bookingDetails.price)}</span>
            </div>
            <div className="row">
              <span>Taxes & Fees:</span>
              <span>{formatPrice(taxes)}</span>
            </div>
          </div>
          <div className="total-row">
            <span>Total Price:</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainGrid;
