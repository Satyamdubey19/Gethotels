import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import DatePickerRange from "../SearchSection/DatePickerRange";
import GuestSelector from "../SearchSection/GuestSelection";
import SearchButton from "../SearchSection/SearchButton";
import "../SearchSection/SearchSection.css";
import { getCurrentUser } from "../../api/profileapi";
import { createBooking } from "../../api/createBooking";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);

const AvailabilitySection = ({ data: hotel }) => {
  const navigate = useNavigate();

  const todayIso = new Date().toISOString().split("T")[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowIso = tomorrow.toISOString().split("T")[0];

  const [checkInDate, setCheckInDate] = useState(todayIso);
  const [checkOutDate, setCheckOutDate] = useState(tomorrowIso);
  const [numGuests, setNumGuests] = useState("2");

  const [availableRooms, setAvailableRooms] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    handleSubmit();
  }, []);

  const handleSubmit = (e) => {
    e?.preventDefault?.();
    setError(null);

    if (!checkInDate || !checkOutDate) {
      setError("Please select both a check-in and check-out date.");
      setShowResults(false);
      return;
    }

    const ci = new Date(checkInDate);
    const co = new Date(checkOutDate);
    if (co <= ci) {
      setError("Check-out date must be after the check-in date.");
      setShowResults(false);
      return;
    }

    if (
      hotel &&
      Array.isArray(hotel.availability) &&
      hotel.availability.length > 0
    ) {
      setAvailableRooms(hotel.availability);
      setShowResults(true);
    } else {
      setAvailableRooms([]);
      setShowResults(false);
    }
  };

  const handleBookNowClick = async (selectedRoom) => {
    const loggedInUser = await getCurrentUser();

    if (!loggedInUser) {
      navigate("/login");
      return;
    }

    const safeGuests = Number(numGuests) > 0 ? Number(numGuests) : 1;

    navigate("/payment", {
      state: {
        hotelId: hotel.id,
        hotelName: hotel.name,
        hotelLocation: hotel.location,
        hotelImage: hotel.image,
        roomType: selectedRoom.roomType,
        pricePerNight: selectedRoom.pricePerNight,
        checkIn: checkInDate,
        checkOut: checkOutDate,
        guests: safeGuests, 
      },
    });
  };

  return (
    <section className="search-section full-width-content" id="availability">
      <div className="search-section-content" style={{ width: "100%" }}>
        {showResults && availableRooms.length > 0 && (
          <h3 style={{ marginBottom: 12 }}>Available Room Types</h3>
        )}

        <form
        id="available-form"
          className="search-form detail-page-search-form"
          onSubmit={handleSubmit}
        >
          <div className="date-picker-group-wrapper">
            <label htmlFor="Date">Date</label>
            <DatePickerRange
              checkin={checkInDate}
              checkout={checkOutDate}
              onCheckinChange={(iso) => setCheckInDate(iso)}
              onCheckoutChange={(iso) => setCheckOutDate(iso)}
              dateFormat="yyyy-MM-dd"
              placeholder="Check-in → Check-out"
            />
          </div>

          <div className="form-group-guest">
            <GuestSelector
              value={Number(numGuests)}
              onChange={(value) => setNumGuests(String(value))}
              className="form-input"
              label="Guests"
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "flex-end",
            }}
          >
            <SearchButton
              label={
                <>
                  <i className="fa-solid fa-search"></i> Check
                </>
              }
              className="search-btn"
            />
          </div>
        </form>

        {error && (
          <p
            style={{
              color: "var(--danger-color, #e74c3c)",
              marginTop: "0.75rem",
            }}
          >
            {error}
          </p>
        )}

        <div id="availability-results" style={{ marginTop: 20 }}>
          {showResults && availableRooms.length > 0 ? (
            <>
              <table
                className="dp-availability-table"
                style={{ width: "100%", borderCollapse: "collapse" }}
              >
                <caption style={{ textAlign: "left", marginBottom: 8 }}>
                  Room availability for selected dates
                </caption>
                <thead>
                  <tr>
                    <th style={{ textAlign: "left", padding: "8px 12px" }}>
                      Room Type
                    </th>
                    <th style={{ textAlign: "left", padding: "8px 12px" }}>
                      Price per Night
                    </th>
                    <th style={{ textAlign: "left", padding: "8px 12px" }}>
                      Rooms Available
                    </th>
                    <th style={{ textAlign: "center", padding: "8px 12px" }}>
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {availableRooms.map((room, i) => (
                    <tr
                      key={i}
                      style={{ borderTop: "1px solid var(--border-color)" }}
                    >
                      <td data-label="Room Type" style={{ padding: "12px" }}>
                        {room.roomType}
                      </td>
                      <td
                        data-label="Price per Night"
                        style={{ padding: "12px" }}
                      >
                        {formatPrice(room.pricePerNight)}
                      </td>
                      <td
                        data-label="Rooms Available"
                        style={{ padding: "12px" }}
                      >
                        {room.roomsAvailable}
                      </td>
                      <td
                        data-label="Action"
                        style={{ padding: "12px", textAlign: "center" }}
                      >
                        <button
                          className="dp-book-btn"
                          onClick={() => handleBookNowClick(room)}
                        >
                          Book Now
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : showResults ? (
            <p>No rooms available for selected dates.</p>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default AvailabilitySection;
