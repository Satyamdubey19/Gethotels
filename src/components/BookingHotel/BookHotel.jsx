import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Heading from "./bookHotelHeading";
import Stepper from "./Stepper";
import MainGrid from "./MainGridForm";
import "./booking.css";

const BookHotel = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingDetails, setBookingDetails] = useState(null);

  useEffect(() => {
    if (location.state) {
      setBookingDetails(location.state);
    } else {
      navigate("/");
    }
  }, [location, navigate]);

  if (!bookingDetails) {
    return <div>Loading booking details...</div>;
  }

  return (
    <main>
      <Heading />
      <Stepper currentStep={currentStep} />
      <MainGrid
        currentStep={currentStep}
        setCurrentStep={setCurrentStep}
        bookingDetails={bookingDetails}
      />
    </main>
  );
};

export default BookHotel;
