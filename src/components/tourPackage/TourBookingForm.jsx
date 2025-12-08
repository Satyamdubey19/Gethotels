import { useState } from "react";
import { useNavigate } from "react-router-dom";

const TourBookingForm = ({ price, tourName }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    date: "",
    travelers: 2,
  });
  const [showEnquiryAlert, setShowEnquiryAlert] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.date ||
      !formData.travelers
    ) {
      alert("Please fill out all fields.");
      return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let userIndex = users.findIndex((u) => u.isUserLoggedIn === true);

    if (userIndex === -1) {
      alert("Please log in to send an inquiry.");
      navigate("/login");
      return;
    }

    const tourInquiry = {
      ...formData,
      PlaceName: tourName,
      inquiryDate: new Date().toISOString(),
    };

    if (!users[userIndex].Packages) {
      users[userIndex].Packages = [];
    }
    users[userIndex].Packages.push(tourInquiry);
    localStorage.setItem("users", JSON.stringify(users));

    let allPackages = JSON.parse(localStorage.getItem("Package")) || [];
    allPackages.push(tourInquiry);
    localStorage.setItem("Package", JSON.stringify(allPackages));

    setShowEnquiryAlert(true);
    setTimeout(() => {
      setShowEnquiryAlert(false);
      navigate("/"); 
    }, 3000);
  };

  return (
    <>
      <div className="sticky-card">
        <div className="price-section">
          <p>Starting from</p>
          <span className="price" id="package-price">
            {price.currency}
            {price.amount.toLocaleString()}
          </span>
        </div>
        <p
          id="price-note"
          style={{
            fontSize: "0.875rem",
            color: "#6b7280",
            textAlign: "right",
            marginBottom: "1.5rem",
          }}
        >
          {price.note}
        </p>

        <form className="booking-form" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="date">Travel Date</label>
            <input
              type="date"
              id="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label htmlFor="travelers">Number of Travelers</label>
            <input
              type="number"
              id="travelers"
              min="1"
              value={formData.travelers}
              onChange={handleChange}
              required
            />
          </div>
          <button type="submit" id="submit-btn">
            Send Inquiry
          </button>
        </form>
      </div>

      {/* Enquiry Alert Toast */}
      <div
        className={`enquiry-sent ${showEnquiryAlert ? "show" : ""}`}
        id="enquiry"
      >
        Enquiry Sent Successfully
      </div>
    </>
  );
};

export default TourBookingForm;
