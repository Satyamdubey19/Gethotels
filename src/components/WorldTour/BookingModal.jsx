import React, { useState, useEffect, useRef } from "react";
import styles from "./worldTour.module.css";
import flatpickr from "flatpickr";
import "flatpickr/dist/flatpickr.min.css";

const BookingModal = ({ show, onClose, tour, onSuccess, onError }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    travelers: 1,
  });
  const dateInputRef = useRef(null);
  const modalContentRef = useRef(null);

  useEffect(() => {
    let fp = null;
    if (show && dateInputRef.current) {
      fp = flatpickr(dateInputRef.current, {
        dateFormat: "Y-m-d",
        minDate: "today",
        altInput: true,
        altFormat: "F j, Y",
        placeholder: "Select Travel Date",
      });
    }
    return () => {
      if (fp) {
        fp.destroy();
      }
    };
  }, [show]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOverlayClick = (e) => {
    if (
      modalContentRef.current &&
      !modalContentRef.current.contains(e.target)
    ) {
      onClose();
    }
  };

  const generateRandomId = (length = 8) => {
    return Math.random()
      .toString(36)
      .substring(2, length + 2);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookingId = generateRandomId();

    const travelDate = dateInputRef.current.value;

    if (!travelDate) {
      alert("Please select a travel date.");
      return;
    }

    const bookingDetails = {
      bookingId: bookingId,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      travelers: formData.travelers,
      date: travelDate,
      tourId: tour.id,
      tourDestination: tour.destination,
      pricePerPerson: tour.details.price,
      tourImage: tour.galleryImages[0]?.src || "",
      bookingTimestamp: new Date().toISOString(),
    };

    try {
      let existingUsers = JSON.parse(localStorage.getItem("users")) || [];
      let currUserIdx = existingUsers.findIndex(
        (user) => user.isUserLoggedIn === true
      );
      if (currUserIdx !== -1) {
        if (!Array.isArray(existingUsers[currUserIdx].worldTour)) {
          existingUsers[currUserIdx].worldTour = [];
        }
        existingUsers[currUserIdx].worldTour.push(bookingDetails);
        localStorage.setItem("users", JSON.stringify(existingUsers));
      } else {
        console.log("No logged in.");
      }

      let existingBookings =
        JSON.parse(localStorage.getItem("worldTourBookings")) || [];
      existingBookings.push(bookingDetails);
      localStorage.setItem(
        "worldTourBookings",
        JSON.stringify(existingBookings)
      );

      console.log("Booking Saved:", bookingDetails);
      onSuccess(bookingDetails);
    } catch (error) {
      console.error("Failed to save booking:", error);
      onError();
    }

    setFormData({ name: "", email: "", phone: "", travelers: 1 });
    if (dateInputRef.current._flatpickr) {
      dateInputRef.current._flatpickr.clear();
    }
  };

  if (!show) {
    return null;
  }

  const modalClasses = `${styles.modalOverlay} ${styles.modalActive}`;

  return (
    <div className={modalClasses} onClick={handleOverlayClick}>
      <div className={styles.modalContent} ref={modalContentRef}>
        <button className={styles.closeModalBtn} onClick={onClose}>
          &times;
        </button>
        <h2>Book Your Adventure</h2>
        <p className={styles.modalTourTitleStyle}>
          You are booking: {tour.destination}
        </p>
        <form className={styles.bookingForm} onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="e.g., Virat Kohli"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="e.g., virat.kohli@email.com"
              required
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="phone">Phone Number</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="e.g., +91 12345 67890"
              required
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label htmlFor="travelers">Travelers</label>
              <input
                type="number"
                id="travelers"
                name="travelers"
                min="1"
                required
                value={formData.travelers}
                onChange={handleChange}
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="date">Travel Date</label>
              <input
                type="date"
                id="date"
                name="date"
                placeholder="Select Travel Date"
                required
                ref={dateInputRef}
              />
            </div>
          </div>
          <button type="submit" className={styles.submitBookingBtn}>
            Proceed to Payment
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;
