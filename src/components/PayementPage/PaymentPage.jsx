import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./PaymentPage.css";

const PaymentPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [pending, setPending] = useState(null);

  useEffect(() => {
    if (location.state?.payload) {
      console.log(
        " Received payload from BookingForm:",
        location.state.payload
      );
      setPending(location.state.payload);
      return;
    }

    // ✅ Fallback to localStorage (for page refresh)
    const raw = localStorage.getItem("pendingCarBooking");
    if (!raw) {
      console.warn("❌ No pending booking found - redirecting");
      navigate("/carRental", { replace: true });
      return;
    }

    try {
      const parsed = JSON.parse(raw);
      console.log("📦 Loaded from localStorage:", parsed);
      setPending(parsed);
    } catch (e) {
      console.error("Failed to parse pending booking:", e);
      navigate("/carRental", { replace: true });
    }
  }, [location, navigate]);

  if (!pending) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <p>Loading payment...</p>
      </div>
    );
  }

  const { vehicle, bookingDetails, user, idFile } = pending;

  const calculateTotalPrice = () => {
    if (!bookingDetails?.fromDate || !bookingDetails?.toDate) return 0;
    const from = new Date(bookingDetails.fromDate);
    const to = new Date(bookingDetails.toDate);
    const days = Math.ceil((to - from) / (1000 * 60 * 60 * 24));
    return (vehicle?.price || 0) * Math.max(1, days);
  };

  const totalPrice = calculateTotalPrice();

  const handlePayment = async () => {
    try {
      // Here you would integrate with your payment gateway (Razorpay, Stripe, etc.)
      console.log("💳 Processing payment for:", {
        amount: totalPrice,
        user: user?.name,
        vehicle: vehicle?.name,
      });

      // Example: Initiate Razorpay or Stripe payment
      alert(`Processing payment of ₹${totalPrice}...`);

      // After successful payment, save booking to database
      // await createBooking(pending);
      // navigate("/booking-confirmation", { state: { payload: pending } });
    } catch (error) {
      console.error("Payment error:", error);
      alert("Payment failed. Please try again.");
    }
  };

  return (
    <div className="payment-wrap">
      <div className="payment-container">
        {/* LEFT: Summary Card */}
        <div className="summary-card">
          <h2>Booking Summary</h2>

          <div className="item">
            {vehicle?.image && <img src={vehicle.image} alt={vehicle.name} />}
            <div>
              <h3>{vehicle?.name}</h3>
              <p>
                <strong>Brand:</strong> {vehicle?.brand}
              </p>
              <p>
                <strong>Price:</strong> ₹{vehicle?.price} / day
              </p>
            </div>
          </div>

          <div className="details-section">
            <h4>Rental Details</h4>
            <div className="detail-item">
              <span>From:</span>
              <span>{bookingDetails?.fromDate}</span>
            </div>
            <div className="detail-item">
              <span>To:</span>
              <span>{bookingDetails?.toDate}</span>
            </div>
            <div className="detail-item">
              <span>Drop Location:</span>
              <span>{bookingDetails?.dropLocation}</span>
            </div>
            <div className="detail-item">
              <span>Timing:</span>
              <span>{bookingDetails?.timing || "Standard"}</span>
            </div>
          </div>

          <div className="user-section">
            <h4>Renter Details</h4>
            <p>
              <strong>Name:</strong> {user?.name}
            </p>
            <p>
              <strong>Email:</strong> {user?.email}
            </p>
            <p>
              <strong>Phone:</strong> {user?.phone}
            </p>
          </div>

          {idFile?.data && (
            <div className="id-section">
              <h4>Uploaded ID</h4>
              {idFile.data.startsWith("data:image") ? (
                <img
                  src={idFile.data}
                  alt="ID"
                  style={{ maxWidth: "100%", borderRadius: "4px" }}
                />
              ) : (
                <a href={idFile.data} target="_blank" rel="noreferrer">
                  📄 View {idFile.name}
                </a>
              )}
            </div>
          )}
        </div>

        {/* RIGHT: Payment Card */}
        <div className="payment-right">
          <div className="checkout-card">
            <h3>Payment Details</h3>

            <div className="price-block">
              <div className="price-row">
                <span>Daily Rate:</span>
                <span>₹{vehicle?.price}</span>
              </div>
              <div className="price-row">
                <span>Number of Days:</span>
                <span>
                  {bookingDetails?.fromDate && bookingDetails?.toDate
                    ? Math.ceil(
                        (new Date(bookingDetails.toDate) -
                          new Date(bookingDetails.fromDate)) /
                          (1000 * 60 * 60 * 24)
                      )
                    : "—"}
                </span>
              </div>
              <div className="price-row taxes">
                <span>Taxes & Fees:</span>
                <span>₹{Math.round(totalPrice * 0.1)}</span>
              </div>
              <div className="price-row total">
                <span>Total Amount:</span>
                <span className="amount">₹{Math.round(totalPrice * 1.1)}</span>
              </div>
            </div>

            <button className="pay-btn" onClick={handlePayment}>
              💳 Pay ₹{Math.round(totalPrice * 1.1)}
            </button>
            <button className="btn ghost back-btn" onClick={() => navigate(-1)}>
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
