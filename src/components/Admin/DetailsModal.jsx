import React, { useState, useEffect } from "react";
import AddHotel from "./AddHotel";
import AddUserPost from "./AddPostofUsers";
import AddFlight from "./AddFlights";
import AddCar from "./AddCar";

const getStatusBadge = (isDeleted) => {
  return isDeleted ? (
    <span className="status-badge status-deleted">Deleted</span>
  ) : (
    <span className="status-badge status-confirmed">Confirmed</span>
  );
};

const HotelView = ({ item }) => (
  <div className="modal-view-details">
    <p>
      <strong>Booking ID:</strong> <span>{item.bookingId || "N/A"}</span>
    </p>
    <p>
      <strong>Full Name:</strong>{" "}
      <span>
        {item["first-name"] || ""} {item["last-name"] || ""}
      </span>
    </p>
    <p>
      <strong>Email:</strong> <span>{item.email || "N/A"}</span>
    </p>
    <p>
      <strong>Room Type:</strong> <span>{item.roomType || "Standard"}</span>
    </p>
    <p>
      <strong>Check-in Date:</strong> <span>{item.checkin || "N/A"}</span>
    </p>
    <p>
      <strong>Check-out Date:</strong> <span>{item.checkout || "N/A"}</span>
    </p>
    <p>
      <strong>Total Price:</strong> <span>${item.price || "N/A"}</span>
    </p>
    <p>
      <strong>Status:</strong>{" "}
      <span>{getStatusBadge(item.status === "Deleted")}</span>
    </p>
  </div>
);

const FlightView = ({ item }) => {
  const p = item.passenger || {};
  const f = item.flight || {};
  const s = item.price || {};
  return (
    <div className="modal-view-details">
      <p>
        <strong>Passenger Name:</strong>{" "}
        <span>
          {p.firstName || ""} {p.lastName || ""}
        </span>
      </p>
      <p>
        <strong>Email:</strong> <span>{p.email || "N/A"}</span>
      </p>
      <p>
        <strong>Flight No.:</strong> <span>{f.flightNumber || "N/A"}</span>
      </p>
      <p>
        <strong>Airline:</strong> <span>{f.airline || "N/A"}</span>
      </p>
      <p>
        <strong>From:</strong> <span>{f.from?.city || "N/A"}</span>
      </p>
      <p>
        <strong>To:</strong> <span>{f.to?.city || "N/A"}</span>
      </p>
      <p>
        <strong>Departure Date:</strong> <span>{f.departureDate || "N/A"}</span>
      </p>
      <p>
        <strong>Class:</strong> <span>{s.classNameLabel || "N/A"}</span>
      </p>{" "}
      <p>
        <strong>Total Price:</strong> <span>${s.total || "N/A"}</span>
      </p>{" "}
      <p>
        <strong>Status:</strong>{" "}
        <span>{getStatusBadge(item.status === "Deleted")}</span>
      </p>
    </div>
  );
};

const CarView = ({ item }) => (
  <div className="modal-view-details">
    <p>
      <strong>Booking ID:</strong> <span>{item.id || "N/A"}</span>
    </p>
    <p>
      <strong>Name:</strong>{" "}
      <span>
        {item.user?.firstName || ""} {item.user?.lastName || ""}
      </span>
    </p>
    <p>
      <strong>Email:</strong> <span>{item.user?.email || "N/A"}</span>
    </p>
    <p>
      <strong>Contact:</strong> <span>{item.user?.phone || "N/A"}</span>
    </p>
    <p>
      <strong>Vehicle:</strong> <span>{item.item || "N/A"}</span>
    </p>
    <p>
      <strong>Start Date:</strong> <span>{item.startDate || "N/A"}</span>
    </p>
    <p>
      <strong>End Date:</strong> <span>{item.endDate || "N/A"}</span>
    </p>
    <p>
      <strong>Total Price:</strong> <span>${item.price || "N/A"}</span>
    </p>
    <p>
      <strong>Status:</strong>{" "}
      <span>{getStatusBadge(item.status === "Deleted")}</span>
    </p>
  </div>
);

const ActivityView = ({ item }) => (
  <div className="modal-view-details">
    <p>
      <strong>Booking ID:</strong> <span>{item.id || "N/A"}</span>
    </p>
    <p>
      <strong>Name:</strong>{" "}
      <span>
        {item.user?.firstName || ""} {item.user?.lastName || ""}
      </span>
    </p>
    <p>
      <strong>Email:</strong> <span>{item.user?.email || "N/A"}</span>
    </p>
    <p>
      <strong>Location:</strong> <span>{item.location || "N/A"}</span>
    </p>
    <p>
      <strong>Category:</strong> <span>{item.category || "N/A"}</span>
    </p>
    <p>
      <strong>Date:</strong> <span>{item.startDate || "N/A"}</span>
    </p>
    <p>
      <strong>Total Price:</strong> <span>${item.price || "N/A"}</span>
    </p>
    <p>
      <strong>Status:</strong>{" "}
      <span>{getStatusBadge(item.status === "Deleted")}</span>
    </p>
  </div>
);

const WorldTourView = ({ item }) => (
  <div className="modal-view-details">
    <p>
      <strong>Booking ID:</strong> <span>{item.bookingId || "N/A"}</span>
    </p>
    <p>
      <strong>Paid By:</strong> <span>{item.paidBy || "N/A"}</span>
    </p>
    <p>
      <strong>Destination:</strong> <span>{item.tourDestination || "N/A"}</span>
    </p>
    <p>
      <strong>Travelers:</strong> <span>{item.travelers || "N/A"}</span>
    </p>
    <p>
      <strong>Price Per Person:</strong>{" "}
      <span>₹{item.pricePerPerson || 0}</span>
    </p>
    <p>
      <strong>Total Price:</strong>{" "}
      <span>
        ₹{(item.travelers * (item.pricePerPerson || 0)).toLocaleString("en-IN")}
      </span>
    </p>
    <p>
      <strong>Booked On:</strong>{" "}
      <span>
        {item.paymentTimestamp
          ? new Date(item.paymentTimestamp).toLocaleDateString()
          : "N/A"}
      </span>
    </p>
    <p>
      <strong>Status:</strong>{" "}
      <span>
        {getStatusBadge(
          item.status === "Deleted" || item.bookingStatus === "cancelled"
        )}
      </span>
    </p>
  </div>
);

const QueryView = ({ item }) => (
  <div className="modal-view-details">
    <p>
      <strong>Full Name:</strong>{" "}
      <span>{item.fullName || item.guestName || "N/A"}</span>
    </p>
    <p>
      <strong>Email:</strong> <span>{item.email || "N/A"}</span>
    </p>
    {item.PlaceName && (
      <p>
        <strong>Place Name:</strong> <span>{item.PlaceName}</span>
      </p>
    )}
    {item.travelers && (
      <p>
        <strong>No. of Travelers:</strong> <span>{item.travelers}</span>
      </p>
    )}
    {item.date && (
      <p>
        <strong>Date:</strong> <span>{item.date}</span>
      </p>
    )}
    {item.subject && (
      <p>
        <strong>Subject:</strong> <span>{item.subject}</span>
      </p>
    )}
    {item.message && (
      <p>
        <strong>Message:</strong>{" "}
        <span>{item.message.replace(/\n/g, "<br>")}</span>
      </p>
    )}
    <p>
      <strong>Status:</strong>{" "}
      <span>{getStatusBadge(item.status === "Deleted")}</span>
    </p>
  </div>
);

const HotelEdit = ({ item, onSave }) => {
  const [formData, setFormData] = useState({
    "first-name": item["first-name"] || "",
    "last-name": item["last-name"] || "",
    email: item.email || "",
    roomType: item.roomType || "Standard",
    checkin: item.checkin || "",
    checkout: item.checkout || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form className="modal-form" id="edit-form" onSubmit={handleSubmit}>
      <p className="modal-form-static-info">
        <strong>Booking ID:</strong> <span>{item.bookingId || "N/A"}</span>
      </p>
      <div>
        <label>First Name:</label>
        <input
          type="text"
          name="first-name"
          value={formData["first-name"]}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Last Name:</label>
        <input
          type="text"
          name="last-name"
          value={formData["last-name"]}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Room Type:</label>
        <input
          type="text"
          name="roomType"
          value={formData.roomType}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Check-in:</label>
        <input
          type="date"
          name="checkin"
          value={formData.checkin}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Check-out:</label>
        <input
          type="date"
          name="checkout"
          value={formData.checkout}
          onChange={handleChange}
        />
      </div>
      <p className="modal-form-static-info">
        <strong>Total Price:</strong> <span>${item.price || "N/A"}</span>
      </p>
      <div className="modal-actions">
        <button type="submit" className="modal-actions-btn">
          Save Changes
        </button>
      </div>
    </form>
  );
};

const FlightEdit = ({ item, onSave }) => {
  const [formData, setFormData] = useState({
    firstName: item.passenger?.firstName || "",
    lastName: item.passenger?.lastName || "",
    email: item.passenger?.email || "",
    departureDate: item.flight?.departureDate || "",
    classNameLabel: item.price?.classNameLabel || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedItem = {
      ...item,
      passenger: {
        ...item.passenger,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
      },
      flight: {
        ...item.flight,
        departureDate: formData.departureDate,
      },
      price: {
        ...item.price,
        classNameLabel: formData.classNameLabel,
      },
    };
    onSave(updatedItem);
  };

  return (
    <form className="modal-form" id="edit-form" onSubmit={handleSubmit}>
      <div>
        <label>First Name:</label>
        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Last Name:</label>
        <input
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </div>
      <p className="modal-form-static-info">
        <strong>Flight:</strong>{" "}
        <span>{item.flight?.flightNumber || "N/A"}</span>
      </p>
      <div>
        <label>Departure Date:</label>
        <input
          type="date"
          name="departureDate"
          value={formData.departureDate}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Class:</label>
        <input
          type="text"
          name="classNameLabel"
          value={formData.classNameLabel}
          onChange={handleChange}
        />
      </div>
      <p className="modal-form-static-info">
        <strong>Total Price:</strong> <span>${item.price?.total || "N/A"}</span>
      </p>
      <div className="modal-actions">
        <button type="submit" className="modal-actions-btn">
          Save Changes
        </button>
      </div>
    </form>
  );
};

const CarEdit = ({ item, onSave }) => {
  const [formData, setFormData] = useState({
    firstName: item.user?.firstName || "",
    lastName: item.user?.lastName || "",
    email: item.user?.email || "",
    phone: item.user?.phone || "",
    item: item.item || "",
    startDate: item.startDate || "",
    endDate: item.endDate || "",
  });

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedItem = {
      ...item,
      user: {
        ...item.user,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
      },
      item: formData.item,
      startDate: formData.startDate,
      endDate: formData.endDate,
    };
    onSave(updatedItem);
  };

  return (
    <form className="modal-form" id="edit-form" onSubmit={handleSubmit}></form>
  );
};

const ActivityEdit = ({ item, onSave }) => {
  const [formData, setFormData] = useState({
    firstName: item.user?.firstName || "",
    lastName: item.user?.lastName || "",
    email: item.user?.email || "",
    location: item.location || "",
    category: item.category || "",
    startDate: item.startDate || "",
  });

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedItem = {
      ...item,
      user: {
        ...item.user,
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
      },
      location: formData.location,
      category: formData.category,
      startDate: formData.startDate,
    };
    onSave(updatedItem);
  };

  return (
    <form className="modal-form" id="edit-form" onSubmit={handleSubmit}></form>
  );
};

const WorldTourEdit = ({ item, onSave }) => {
  const [formData, setFormData] = useState({
    paidBy: item.paidBy || "",
    tourDestination: item.tourDestination || "",
    travelers: item.travelers || 0,
  });

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...item,
      ...formData,
      travelers: parseInt(formData.travelers, 10) || 0,
    });
  };

  return (
    <form className="modal-form" id="edit-form" onSubmit={handleSubmit}></form>
  );
};

const QueryEdit = ({ item, onSave }) => {
  const [formData, setFormData] = useState({
    fullName: item.fullName || "",
    email: item.email || "",
    PlaceName: item.PlaceName || "",
    travelers: item.travelers || "",
    date: item.date || "",
  });

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...item, ...formData });
  };

  return (
    <form className="modal-form" id="edit-form" onSubmit={handleSubmit}></form>
  );
};

const HotelInventoryEdit = ({ item, onSave }) => {
  const [formData, setFormData] = useState({
    name: item.name || "",
    location: item.location || "",
    currentPrice: item.currentPrice || 0,
    reviewRating: item.reviewRating || 0,
    brand: item.brand || "",
    image: item.image || "",
  });

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...item,
      ...formData,
      currentPrice: parseFloat(formData.currentPrice) || 0,
      reviewRating: parseFloat(formData.reviewRating) || 0,
    });
  };

  return (
    <form className="modal-form" id="edit-form" onSubmit={handleSubmit}>
      <div>
        <label>Hotel Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Location:</label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Brand:</label>
        <input
          type="text"
          name="brand"
          value={formData.brand}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Price (₹):</label>
        <input
          type="number"
          name="currentPrice"
          value={formData.currentPrice}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Rating (1-5):</label>
        <input
          type="number"
          step="0.1"
          min="0"
          max="5"
          name="reviewRating"
          value={formData.reviewRating}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Image URL:</label>
        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
        />
      </div>
      <div className="modal-actions">
        <button type="submit" className="modal-actions-btn">
          Save Changes
        </button>
      </div>
    </form>
  );
};

const FlightInventoryEdit = ({ item, onSave }) => {
  const [formData, setFormData] = useState({
    airline: item.airline || "",
    flightNumber: item.flightNumber || "",
    fromCity: item.from?.city || "",
    toCity: item.to?.city || "",
    departureDate: item.departureDate || "",
    economyPrice: item.pricing?.economy || 0,
  });

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...item,
      airline: formData.airline,
      flightNumber: formData.flightNumber,
      from: { ...item.from, city: formData.fromCity },
      to: { ...item.to, city: formData.toCity },
      departureDate: formData.departureDate,
      pricing: {
        ...item.pricing,
        economy: parseFloat(formData.economyPrice) || 0,
      },
    });
  };

  return (
    <form className="modal-form" id="edit-form" onSubmit={handleSubmit}>
      <p className="modal-form-static-info">
        <strong>Route:</strong>{" "}
        <span>
          {item.from?.code || "N/A"} - {item.to?.code || "N/A"}
        </span>
      </p>
      <div>
        <label>Airline:</label>
        <input
          type="text"
          name="airline"
          value={formData.airline}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Flight No.:</label>
        <input
          type="text"
          name="flightNumber"
          value={formData.flightNumber}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>From City:</label>
        <input
          type="text"
          name="fromCity"
          value={formData.fromCity}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>To City:</label>
        <input
          type="text"
          name="toCity"
          value={formData.toCity}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Date:</label>
        <input
          type="date"
          name="departureDate"
          value={formData.departureDate}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Price (Econ ₹):</label>
        <input
          type="number"
          name="economyPrice"
          value={formData.economyPrice}
          onChange={handleChange}
        />
      </div>
      <div className="modal-actions">
        <button type="submit" className="modal-actions-btn">
          Save Changes
        </button>
      </div>
    </form>
  );
};

const CarInventoryEdit = ({ item, onSave }) => {
  const [formData, setFormData] = useState({
    name: item.name || "",
    brand: item.brand || "",
    type: item.type || "car",
    price: item.price || 0,
    engine: item.engine || "",
    transmission: item.transmission || "",
    fuel: item.fuel || "",
    seating: item.seating || 0,
    boot: item.boot || "",
    mileage: item.mileage || "",
    description: item.description || "",
    location: item.location || "",

    image: null,
    imagePreview: item.image || item.imageUrl || "",
    galleryImages: [],
    galleryPreviews: item.galleryImages || item.galleryImageUrls || [],
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFormData((prev) => ({
      ...prev,
      image: file,
      imagePreview: URL.createObjectURL(file),
    }));
  };

  const handleGalleryUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    setFormData((prev) => ({
      ...prev,
      galleryImages: [...prev.galleryImages, ...files],
      galleryPreviews: [
        ...prev.galleryPreviews,
        ...files.map((f) => URL.createObjectURL(f)),
      ],
    }));
  };

  const removeGalleryImage = (index) => {
    setFormData((prev) => ({
      ...prev,
      galleryImages: prev.galleryImages.filter((_, i) => i !== index),
      galleryPreviews: prev.galleryPreviews.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...item,
      name: formData.name,
      brand: formData.brand,
      type: formData.type,
      price: parseFloat(formData.price) || 0,
      engine: formData.engine,
      transmission: formData.transmission,
      fuel: formData.fuel,
      seating: parseInt(formData.seating) || 0,
      boot: formData.boot,
      mileage: formData.mileage,
      description: formData.description,
      location: formData.location,

      image: formData.image,
      imagePreview: formData.imagePreview,
      galleryImages: formData.galleryImages,
      galleryPreviews: formData.galleryPreviews,
      id: item.id || item._id,
      _id: item.id || item._id,
    });
  };

  return (
    <form className="modal-form" onSubmit={handleSubmit}>
      <div>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Brand:</label>
        <input
          type="text"
          name="brand"
          value={formData.brand}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Type:</label>
        <select name="type" value={formData.type} onChange={handleChange}>
          <option value="car">Car</option>
          <option value="bike">Bike</option>
        </select>
      </div>

      <div>
        <label>Price (₹):</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Engine:</label>
        <input
          type="text"
          name="engine"
          value={formData.engine}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Transmission:</label>
        <input
          type="text"
          name="transmission"
          value={formData.transmission}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Fuel Type:</label>
        <input
          type="text"
          name="fuel"
          value={formData.fuel}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Seating:</label>
        <input
          type="number"
          name="seating"
          value={formData.seating}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Boot Space:</label>
        <input
          type="text"
          name="boot"
          value={formData.boot}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Mileage:</label>
        <input
          type="text"
          name="mileage"
          value={formData.mileage}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Location:</label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
        />
      </div>

      <div>
        <label>Description:</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      {/* MAIN IMAGE */}
      <div>
        <label>Main Image:</label>
        <input type="file" accept="image/*" onChange={handleImageUpload} />
        {formData.imagePreview && (
          <img
            src={formData.imagePreview}
            width="120"
            style={{ marginTop: "5px", borderRadius: "4px" }}
            alt="preview"
          />
        )}
        {!formData.imagePreview && !formData.image && (
          <p style={{ fontSize: "0.9rem", color: "#999" }}>No image selected</p>
        )}
      </div>

      {/* GALLERY IMAGES */}
      <div>
        <label>Gallery Images:</label>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleGalleryUpload}
        />
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginTop: "10px",
            flexWrap: "wrap",
          }}
        >
          {formData.galleryPreviews.map((src, i) => (
            <div key={i} style={{ position: "relative" }}>
              <img
                src={src}
                width="80"
                style={{ borderRadius: "4px" }}
                alt={`gallery-${i}`}
              />
              <button
                type="button"
                onClick={() => removeGalleryImage(i)}
                style={{
                  position: "absolute",
                  top: "-8px",
                  right: "-8px",
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "50%",
                  width: "24px",
                  height: "24px",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="modal-actions">
        <button type="submit" className="modal-actions-btn">
          Save Changes
        </button>
      </div>
    </form>
  );
};

const ActivityInventoryEdit = ({ item, onSave }) => {
  const [formData, setFormData] = useState({
    title: item.title || "",
    category: item.category || "",
    price: item.price || 0,
    image: item.image || "",
  });

  const handleChange = (e) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...item,
      ...formData,
      price: parseFloat(formData.price) || 0,
    });
  };

  return (
    <form className="modal-form" id="edit-form" onSubmit={handleSubmit}>
      <div>
        <label>Title:</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Category:</label>
        <input
          type="text"
          name="category"
          value={formData.category}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Price (₹):</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
        />
      </div>
      <div>
        <label>Image URL:</label>
        <input
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
        />
      </div>
      <div className="modal-actions">
        <button type="submit" className="modal-actions-btn">
          Save Changes
        </button>
      </div>
    </form>
  );
};

const DetailsModal = ({ isOpen, item, type, isEditMode, onClose, onSave }) => {
  if (!isOpen || !item) {
    return null;
  }

  const renderContent = () => {
    const props = { item, onSave };

    switch (type) {
      case "hotel":
        return isEditMode ? (
          <HotelEdit {...props} />
        ) : (
          <HotelView item={item} />
        );
      case "flights":
        return isEditMode ? (
          <FlightEdit {...props} />
        ) : (
          <FlightView item={item} />
        );
      case "car":
        return isEditMode ? <CarEdit {...props} /> : <CarView item={item} />;
      case "activity":
        return isEditMode ? (
          <ActivityEdit {...props} />
        ) : (
          <ActivityView item={item} />
        );
      case "worldTour":
        return isEditMode ? (
          <WorldTourEdit {...props} />
        ) : (
          <WorldTourView item={item} />
        );

      case "hotelInventory":
        if (isEditMode && !item._id) {
          return <AddHotel item={item} onSave={onSave} />;
        }

        return <HotelInventoryEdit {...props} />;

      case "flightInventory":
        if (isEditMode && !item._id) {
          return <AddFlight item={item} onSave={onSave} />;
        }

        return <FlightInventoryEdit {...props} />;

      case "carInventory":
        return <CarInventoryEdit item={item} onSave={onSave} />;

      case "activityInventory":
        return <ActivityInventoryEdit {...props} />;
      case "userpostInventory":
        return <AddUserPost onSave={onSave} item={item} />;

      case "packageQuery":
      case "contactQuery":
        return isEditMode ? (
          <QueryEdit {...props} />
        ) : (
          <QueryView item={item} />
        );
      default:
        return <p>Unsupported modal type: {type}</p>;
    }
  };

  return (
    <div className="actions-modal show" role="dialog" onClick={onClose}>
      <div className="add-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 id="modal-title">
            {isEditMode
              ? item.id || item.bookingId
                ? "Edit Details"
                : "Add New Item"
              : "Booking Details"}
          </h2>
          <button className="close-btn" id="close-btn" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body" id="modal-body-content">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default DetailsModal;
