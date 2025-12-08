import React, { useState } from "react";
import { useAdminData } from ".././Context/AdminDataContext";
import BookingsTable from "./BookingsTable";
import { useOutletContext } from "react-router-dom"; // Keep this to pass context to child

const Bookings = () => {
  const [currentView, setCurrentView] = useState("Hotels");
  const allData = useAdminData();

  const { handleOpenModal, handleOpenAlert } = useOutletContext();

  const handleSelectChange = (e) => {
    setCurrentView(e.target.value);
  };


  const getBookingData = () => {
    switch (currentView) {
      case "Hotels":
        return {
          data: allData.hotel,
          headers: [
            "Booking ID",
            "Email",
            "Room Type",
            "Check-in",
            "Check-out",
            "Status",
            "Actions",
          ],
          type: "hotel",
        };
      case "Flights":
        return {
          data: allData.flights,
          headers: [
            "Flight No.",
            "Airline",
            "From",
            "To",
            "Departure",
            "Class",
            "Status",
            "Actions",
          ],
          type: "flights",
        };
      case "Cars":
        return {
          data: allData.car,
          headers: [
            "Booking ID",
            "Email",
            "Vehicle",
            "Start Date",
            "End Date",
            "Status",
            "Actions",
          ],
          type: "car",
        };
      case "Activites":
        return {
          data: allData.activity,
          headers: [
            "Booking ID",
            "Email",
            "Location",
            "Date",
            "Category",
            "Status",
            "Actions",
          ],
          type: "activity",
        };
      case "WorldTours":
        return {
          data: allData.worldTour,
          headers: [
            "Booking ID",
            "Paid By",
            "Destination",
            "Travelers",
            "Price/Person",
            "Status",
            "Actions",
          ],
          type: "worldTour",
        };
      default:
        return { data: [], headers: [], type: null };
    }
  };

  const { data, headers, type } = getBookingData();

  return (
    <section id="bookings-content" className="tab-content active">
      <div className="heading-container">
        <h1 className="content-header">All Bookings</h1>


        <div className="select-container">
          <select
            name="select-options"
            id="select-options"
            onChange={handleSelectChange}
            value={currentView}
          >
            <option value="Hotels">Hotels</option>
            <option value="Flights">Flights</option>
            <option value="Cars">Car Rental</option>
            <option value="Activites">Activity</option>
            <option value="WorldTours">World Tours</option>
          </select>
        </div>
      </div>

      <BookingsTable
        data={data}
        headers={headers}
        type={type}
        handleOpenModal={handleOpenModal}
        handleOpenAlert={handleOpenAlert}
      />
    </section>
  );
};

export default Bookings;
