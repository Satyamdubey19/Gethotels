import { useState } from "react";

import "./AddFlight.css";
const AddFlight = ({ item = {}, onSave }) => {
  const [form, setForm] = useState({
    flightId: item.flightId || "",
    flightName: item.flightName || "",
    flightNumber: item.flightNumber || "",
    airline: item.airline || "",
    aircraft: item.aircraft || "",
    flightDescription: item.flightDescription || "No description",
    logoUrl: item.logoUrl || "https://dummyimage.com/600x400",
    stops: item.stops || "Non-stop",
    route: item.route || "UNKNOWN",

    from: {
      code: item.from?.code || "",
      city: item.from?.city || "",
    },

    to: {
      code: item.to?.code || "",
      city: item.to?.city || "",
    },

    departureDate: item.departureDate || "",
    arrivalDate: item.arrivalDate || "",
    returnDate: item.returnDate || "",

    departureTime: item.departureTime || "",
    arrivalTime: item.arrivalTime || "",
    duration: item.duration || "",

    pricing: {
      economy: item.pricing?.economy || 0,
      business: item.pricing?.business || 0,
      first: item.pricing?.first || 0,
    },

    baggage: {
      carryOn: item.baggage?.carryOn || "",
      checked: item.baggage?.checked || "",
    },

    amenities: {
      wifi: item.amenities?.wifi || false,
      inFlightEntertainment: item.amenities?.inFlightEntertainment || false,
      meal: item.amenities?.meal || "None",
    },
  });

  const handleNestedChange = (path, value) => {
    setForm((prev) => {
      const copy = structuredClone(prev);
      const keys = path.split(".");
      let obj = copy;

      keys.slice(0, -1).forEach((key) => (obj = obj[key]));
      obj[keys[keys.length - 1]] = value;

      return copy;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form className="flight-form-container" onSubmit={handleSubmit}>
      <h3 className="flight-form-title">Add / Edit Flight</h3>

      {/* Flight ID */}
      <div className="flight-form-group">
        <label className="flight-form-label">Flight ID:</label>
        <input
          className="flight-form-input"
          value={form.flightId}
          onChange={(e) => handleNestedChange("flightId", e.target.value)}
        />
      </div>

      {/* BASIC INFO */}
      <div className="flight-form-group">
        <label className="flight-form-label">Flight Name:</label>
        <input
          className="flight-form-input"
          value={form.flightName}
          onChange={(e) => handleNestedChange("flightName", e.target.value)}
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">Airline:</label>
        <input
          className="flight-form-input"
          value={form.airline}
          onChange={(e) => handleNestedChange("airline", e.target.value)}
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">Flight Number:</label>
        <input
          className="flight-form-input"
          value={form.flightNumber}
          onChange={(e) => handleNestedChange("flightNumber", e.target.value)}
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">Aircraft:</label>
        <input
          className="flight-form-input"
          value={form.aircraft}
          onChange={(e) => handleNestedChange("aircraft", e.target.value)}
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">Description:</label>
        <textarea
          className="flight-form-textarea"
          value={form.flightDescription}
          onChange={(e) =>
            handleNestedChange("flightDescription", e.target.value)
          }
        />
      </div>

      <hr className="flight-form-divider" />
      <h4 className="flight-form-section-title">Route Details</h4>

      <div className="flight-form-group">
        <label className="flight-form-label">From Code:</label>
        <input
          className="flight-form-input"
          value={form.from.code}
          onChange={(e) => handleNestedChange("from.code", e.target.value)}
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">From City:</label>
        <input
          className="flight-form-input"
          value={form.from.city}
          onChange={(e) => handleNestedChange("from.city", e.target.value)}
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">To Code:</label>
        <input
          className="flight-form-input"
          value={form.to.code}
          onChange={(e) => handleNestedChange("to.code", e.target.value)}
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">To City:</label>
        <input
          className="flight-form-input"
          value={form.to.city}
          onChange={(e) => handleNestedChange("to.city", e.target.value)}
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">Route (e.g., DED-DEL):</label>
        <input
          className="flight-form-input"
          value={form.route}
          onChange={(e) => handleNestedChange("route", e.target.value)}
        />
      </div>

      <hr className="flight-form-divider" />
      <h4 className="flight-form-section-title">Time Details</h4>

      <div className="flight-form-group">
        <label className="flight-form-label">Departure Date:</label>
        <input
          type="date"
          className="flight-form-input"
          value={form.departureDate}
          onChange={(e) => handleNestedChange("departureDate", e.target.value)}
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">Arrival Date:</label>
        <input
          type="date"
          className="flight-form-input"
          value={form.arrivalDate}
          onChange={(e) => handleNestedChange("arrivalDate", e.target.value)}
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">Departure Time:</label>
        <input
          className="flight-form-input"
          value={form.departureTime}
          onChange={(e) => handleNestedChange("departureTime", e.target.value)}
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">Arrival Time:</label>
        <input
          className="flight-form-input"
          value={form.arrivalTime}
          onChange={(e) => handleNestedChange("arrivalTime", e.target.value)}
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">Duration:</label>
        <input
          className="flight-form-input"
          value={form.duration}
          onChange={(e) => handleNestedChange("duration", e.target.value)}
        />
      </div>

      <hr className="flight-form-divider" />
      <h4 className="flight-form-section-title">Pricing</h4>

      <div className="flight-form-group">
        <label className="flight-form-label">Economy:</label>
        <input
          type="number"
          className="flight-form-input"
          value={form.pricing.economy}
          onChange={(e) =>
            handleNestedChange("pricing.economy", e.target.value)
          }
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">Business:</label>
        <input
          type="number"
          className="flight-form-input"
          value={form.pricing.business}
          onChange={(e) =>
            handleNestedChange("pricing.business", e.target.value)
          }
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">First Class:</label>
        <input
          type="number"
          className="flight-form-input"
          value={form.pricing.first}
          onChange={(e) => handleNestedChange("pricing.first", e.target.value)}
        />
      </div>

      <hr className="flight-form-divider" />
      <h4 className="flight-form-section-title">Baggage</h4>

      <div className="flight-form-group">
        <label className="flight-form-label">Carry On:</label>
        <input
          className="flight-form-input"
          value={form.baggage.carryOn}
          onChange={(e) =>
            handleNestedChange("baggage.carryOn", e.target.value)
          }
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">Checked:</label>
        <input
          className="flight-form-input"
          value={form.baggage.checked}
          onChange={(e) =>
            handleNestedChange("baggage.checked", e.target.value)
          }
        />
      </div>

      <hr className="flight-form-divider" />
      <h4 className="flight-form-section-title">Amenities</h4>

      <div className="flight-form-group">
        <label className="flight-form-label">WiFi:</label>
        <input
          type="checkbox"
          className="flight-form-checkbox"
          checked={form.amenities.wifi}
          onChange={(e) =>
            handleNestedChange("amenities.wifi", e.target.checked)
          }
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">In-flight Entertainment:</label>
        <input
          type="checkbox"
          className="flight-form-checkbox"
          checked={form.amenities.inFlightEntertainment}
          onChange={(e) =>
            handleNestedChange(
              "amenities.inFlightEntertainment",
              e.target.checked
            )
          }
        />
      </div>

      <div className="flight-form-group">
        <label className="flight-form-label">Meal:</label>
        <input
          className="flight-form-input"
          value={form.amenities.meal}
          onChange={(e) => handleNestedChange("amenities.meal", e.target.value)}
        />
      </div>

      <button type="submit" id="flight-btn" className="flight-form-submit-btn">
        Save Flight
      </button>
    </form>
  );
};

export default AddFlight;
