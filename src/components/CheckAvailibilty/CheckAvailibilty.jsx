import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CheckAvailiblity.css";

const CheckAvailabilityButton = ({ hotelId, isAvailable }) => {
  const [showAvailability, setShowAvailability] = useState(false);
  const navigate = useNavigate();

  const handleCheckAvailability = (e) => {
    e.preventDefault();
    e.stopPropagation(); 

    setShowAvailability(true);

    setTimeout(() => {
      navigate(`/detail/${hotelId}`);
    }, 1000);
  };

  const message = isAvailable ? "Available" : "Not available";
  const messageColor = isAvailable ? "#2ecc40" : "#e74c3c";

  return (
    <div className="btn-msg">
      <button className="check-btn" onClick={handleCheckAvailability}>
        Check Availability
      </button>

      {showAvailability && (
        <div
          className="available-msg"
          style={{ color: messageColor, margin: "auto" }}
        >
          {message}
        </div>
      )}
    </div>
  );
};

export default CheckAvailabilityButton;
