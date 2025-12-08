
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./FlightPayment.css";
import { addFlightBooking  } from "../../../api/flightBookapi";

const FlightPayment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { booking } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState("card");

  const [inputs, setInputs] = useState({
    cardNumber: "",
    cardHolder: "",
    expiryDate: "",
    cvv: "",
    upiId: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputs((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  const handleExpiryChange = (e) => {
    let { value } = e.target;
    value = value.replace(/\D/g, "");
    if (value.length > 2) {
      value = value.slice(0, 2) + " / " + value.slice(2, 4);
    }
    setInputs((prev) => ({
      ...prev,
      expiryDate: value,
    }));
  };

  const validate = () => {
    let newErrors = {};

    if (paymentMethod === "card") {
      if (!inputs.cardHolder.trim()) {
        newErrors.cardHolder = "Cardholder name is required.";
      }
      if (
        !inputs.cardNumber ||
        inputs.cardNumber.replace(/\s/g, "").length !== 16
      ) {
        newErrors.cardNumber = "A valid 16-digit card number is required.";
      }
      if (!inputs.expiryDate || !/^\d{2} \/ \d{2}$/.test(inputs.expiryDate)) {
        newErrors.expiryDate = "Please use MM / YY format.";
      }
      if (!inputs.cvv || inputs.cvv.length < 3 || inputs.cvv.length > 4) {
        newErrors.cvv = "CVV must be 3 or 4 digits.";
      }
    }

    if (paymentMethod === "upi") {
      if (!inputs.upiId.trim()) {
        newErrors.upiId = "UPI ID or number is required.";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayment = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    const payload = {
      flightId: booking.flightId,
      tripType: booking.tripType,
      passengers: booking.passengers,
      className: booking.className,
      departureDate: booking.departureDate,
      returnDate: booking.returnDate,
      price: booking.price,
      passenger: booking.passenger,
      payment: {
        method: paymentMethod,
        status: "Success",
        transactionId: "TRX" + Date.now(),
      },
    };

    try {
      const response = await addFlightBooking(payload);
      alert("Flight booked successfully!");
      navigate("/flights");
    } catch (error) {
      console.error("Booking error:", error);
      alert("Failed to save booking. Try again.");
    }
  };

  if (!booking) {
    return (
      <div className="flight-wrapper">
        <div className="payment-card">
          <div id="card-header">
            <h1>Error</h1>
            <p>No booking details found. Please start over.</p>
            <button
              className="pay-button"
              style={{ marginTop: "20px" }}
              onClick={() => navigate("/flights")}
            >
              Find Flights
            </button>
          </div>
        </div>
      </div>
    );
  }

  const { total } = booking.price;

  return (
    <div className="flight-wrapper">
      <div className="flight-pay-body-container">
        <div className="payment-card">
          <header className="card-header">
            <h1>Secure Payment</h1>
            <p>Complete your travel booking with a safe transaction.</p>
          </header>

          <form id="payment-form" noValidate onSubmit={handlePayment}>
            <div className="payment-methods">
              <div className="method-option">
                <input
                  type="radio"
                  name="payment-method"
                  id="card"
                  value="card"
                  checked={paymentMethod === "card"}
                  onChange={() => {
                    setPaymentMethod("card");
                    setErrors({});
                  }}
                />
                <label htmlFor="card" className="method-label">
                  Credit / Debit Card
                </label>
              </div>
              <div className="method-option">
                <input
                  type="radio"
                  name="payment-method"
                  id="upi"
                  value="upi"
                  checked={paymentMethod === "upi"}
                  onChange={() => {
                    setPaymentMethod("upi");
                    setErrors({});
                  }}
                />
                <label htmlFor="upi" className="method-label">
                  UPI
                </label>
              </div>
            </div>

            {paymentMethod === "card" && (
              <div id="card-details" className="payment-details">
                <div className="form-group">
                  <label htmlFor="card-number">Card Number</label>
                  <input
                    type="text"
                    id="card-number"
                    name="cardNumber"
                    placeholder="XXXX XXXX XXXX XXXX"
                    value={inputs.cardNumber}
                    onChange={handleChange}
                    maxLength="19"
                  />
                  <div className="error-message">{errors.cardNumber}</div>
                </div>
                <div className="form-group">
                  <label htmlFor="card-holder">Cardholder Name</label>
                  <input
                    type="text"
                    id="card-holder"
                    name="cardHolder"
                    placeholder="Virat Kohli"
                    value={inputs.cardHolder}
                    onChange={handleChange}
                  />
                  <div className="error-message">{errors.cardHolder}</div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="expiry-date">Expiry Date</label>
                    <input
                      type="text"
                      id="expiry-date"
                      name="expiryDate"
                      placeholder="MM / YY"
                      value={inputs.expiryDate}
                      onChange={handleExpiryChange}
                      maxLength="7"
                    />
                    <div className="error-message">{errors.expiryDate}</div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="cvv">CVV</label>
                    <input
                      type="password"
                      id="cvv"
                      name="cvv"
                      placeholder="•••"
                      maxLength="4"
                      value={inputs.cvv}
                      onChange={handleChange}
                    />
                    <div className="error-message">{errors.cvv}</div>
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === "upi" && (
              <div id="upi-details" className="payment-details">
                <div className="form-group">
                  <label htmlFor="upi-id">Enter UPI ID or Number</label>
                  <input
                    type="text"
                    id="upi-id"
                    name="upiId"
                    placeholder="yourname@bank or 9876543210"
                    value={inputs.upiId}
                    onChange={handleChange}
                  />
                  <div className="error-message">{errors.upiId}</div>
                </div>
                <p className="upi-info">Pay directly from your favorite apps</p>
                <div className="upi-apps">
                  <img src="/assets/img/google-pay.png" alt="Google Pay" />
                  <img src="/assets/img/phonpe.png" alt="PhonePe" />
                  <img src="/assets/img/amazon-pay.png" alt="Amazon Pay" />
                </div>
              </div>
            )}

            <button className="pay-button" id="pay-now-button" type="submit">
              Pay Securely (&#8377;{total})
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
export default FlightPayment;
