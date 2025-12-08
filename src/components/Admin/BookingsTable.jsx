import React from "react";
import { useOutletContext } from "react-router-dom";

// --- Helper Components ---

const getStatusBadge = (isDeleted) => {
  return isDeleted ? (
    <span className="status-badge status-deleted">Deleted</span>
  ) : (
    <span className="status-badge status-confirmed">Confirmed</span>
  );
};

/**
 * BookingRow is a sub-component that renders the correct table row (<td>s)
 * based on the 'type' of booking (hotel, flights, etc.)
 */
const BookingRow = ({ booking, type, onView, onEdit, onDelete }) => {
  // Check for deleted status from different possible fields
  const isDeleted =
    booking.status === "Deleted" || booking.bookingStatus === "cancelled";

  // Action links to be rendered in the last cell
  const actions = (
    <td className="action-links">
      {isDeleted ? (
        <span>-</span>
      ) : (
        <>
          <a
            href="#"
            className="action-view"
            onClick={(e) => {
              e.preventDefault();
              onView();
            }}
          >
            View
          </a>
          <a
            href="#"
            className="action-edit"
            onClick={(e) => {
              e.preventDefault();
              onEdit();
            }}
          >
            Edit
          </a>
          <a
            href="#"
            className="action-delete"
            onClick={(e) => {
              e.preventDefault();
              onDelete();
            }}
          >
            Delete
          </a>
        </>
      )}
    </td>
  );

  // Render the correct row structure based on the 'type' prop
  switch (type) {
    case "hotel":
      return (
        <tr className="booking-id">
          <td>{booking.bookingId || "N/A"}</td>
          <td>{booking.email || "N/A"}</td>
          <td>{booking.roomType || "Standard"}</td>
          <td>{booking.checkin || "N/A"}</td>
          <td>{booking.checkout || "N/A"}</td>
          <td>{getStatusBadge(isDeleted)}</td>
          {actions}
        </tr>
      );

    case "flights":
      const flight = booking.flight || {}; 
      const summary = booking.price || {}; 
      return (
        <tr className="booking-id">
          <td>{flight.flightNumber || "N/A"}</td>
          <td>{flight.airline || "N/A"}</td>
          <td>{flight.from?.city || "N/A"}</td>
          <td>{flight.to?.city || "N/A"}</td>
          <td>{flight.departureDate || "N/A"}</td>
          <td>{summary.classNameLabel || "N/A"}</td>{" "}
          <td>{getStatusBadge(isDeleted)}</td>
          {actions}
        </tr>
      );

    case "car":
      return (
        <tr className="booking-id">
          <td>{booking.id || "N/A"}</td>
          <td>{booking.user?.email || "N/A"}</td>
          <td>{booking.item || "N/A"}</td>
          <td>{booking.startDate || "N/A"}</td>
          <td>{booking.endDate || "N/A"}</td>
          <td>{getStatusBadge(isDeleted)}</td>
          {actions}
        </tr>
      );
    case "activity":
      return (
        <tr className="booking-id">
          <td>{booking.id || "N/A"}</td>
          <td>{booking.user?.email || "N/A"}</td>
          <td>{booking.location || "N/A"}</td>
          <td>{booking.startDate || "N/A"}</td>
          <td>{booking.category || "N/A"}</td>
          <td>{getStatusBadge(isDeleted)}</td>
          {actions}
        </tr>
      );
    case "worldTour":
      return (
        <tr className="booking-id">
          <td>{booking.bookingId || "N/A"}</td>
          <td>{booking.paidBy || "N/A"}</td>
          <td>{booking.tourDestination || "N/A"}</td>
          <td>{booking.travelers || "N/A"}</td>
          <td>
            {booking.pricePerPerson ? `₹${booking.pricePerPerson}` : "N/A"}
          </td>
          <td>{getStatusBadge(isDeleted)}</td>
          {actions}
        </tr>
      );
    default:
      return (
        <tr>
          <td colSpan={headers.length}>Unknown booking type: {type}</td>
        </tr>
      );
  }
};


const BookingsTable = ({ data, headers, type }) => {
  const { handleOpenModal, handleOpenAlert } = useOutletContext();

  return (
    <div className="content-table-container">
      <div className="table-wrapper">
        <table className="content-table">
          <thead>
            <tr>
              {headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody id="table-details-container">
            {data && data.length > 0 ? (
              data.map((booking, index) => (
                <BookingRow
                  key={booking.id || booking.bookingId || index}
                  booking={booking}
                  type={type}
                  onView={() => handleOpenModal(booking, index, type, false)}
                  onEdit={() => handleOpenModal(booking, index, type, true)}
                  onDelete={() => handleOpenAlert(index, type)}
                />
              ))
            ) : (
              <tr>
                <td
                  colSpan={headers.length}
                  style={{ textAlign: "center", padding: "2rem" }}
                >
                  No bookings found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="table-data" id="totalData">
        <p className="data-info">Showing {data ? data.length : 0} results</p>
      </div>
    </div>
  );
};

export default BookingsTable;
