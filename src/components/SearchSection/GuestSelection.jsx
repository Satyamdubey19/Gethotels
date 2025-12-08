// src/components/Common/GuestSelector.jsx
import React from "react";

/**
 * GuestSelector
 * Props:
 * - value (string|number)
 * - onChange (function)
 * - className (string)
 * - label (string, optional)
 */
const GuestSelector = ({
  value,
  onChange,
  className = "form-input",
  label = "Guests",
}) => {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor="guests">
        <i className="fa-solid fa-user"></i> {label}
      </label>
      <select
        id="guests"
        className={className}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="1">1 Guest</option>
        <option value="2">2 Guests</option>
        <option value="3">3 Guests</option>
        <option value="4">4 Guests</option>
        <option value="5+">5+ Guests</option>
      </select>
    </div>
  );
};

export default GuestSelector;
