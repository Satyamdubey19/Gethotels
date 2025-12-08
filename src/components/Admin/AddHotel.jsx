import React, { useState } from "react";
import "./AddHotel.css";

import axios from "axios";

const AddHotel = ({ onSave, item }) => {
  const handleMainImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post(
        "https://localhost:7222/api/image/upload-main",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setHotelData((prev) => ({
        ...prev,
        image: res.data.url,
        publicId: res.data.publicId,
      }));
    } catch (err) {
      console.error("Main image upload error:", err);
    }
  };

  const [hotelData, setHotelData] = useState({
    name: item?.name || "",
    location: item?.location || "",
    brand: item?.brand || "",
    description: item?.description || "",

    starRating: item?.starRating || "",
    reviewRating: item?.reviewRating || "",
    currentPrice: item?.currentPrice || "",
    originalPrice: item?.originalPrice || "",

    image: item?.image || "",

    galleryImages: item?.galleryImages || [],

    facilities: item?.facilities?.General || [],

    availability: item?.availability || [
      {
        roomType: "Standard Room",
        pricePerNight: "",
        roomsAvailable: "",
      },
    ],
  });
  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    try {
      const formData = new FormData();
      files.forEach((file) => formData.append("files", file));

      const res = await axios.post(
        "https://localhost:7222/api/image/upload-gallery",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      const newGallery = res.data.map((item) => item.url);

      setHotelData((prev) => ({
        ...prev,
        galleryImages: [...prev.galleryImages, ...newGallery],
      }));
    } catch (err) {
      console.error("Gallery upload error:", err);
    }
  };

  const handleChange = (e) => {
    setHotelData({
      ...hotelData,
      [e.target.name]: e.target.value,
    });
  };

  /* ------------------------ Facilities ------------------------ */
  const [facilityInput, setFacilityInput] = useState("");

  const addFacility = () => {
    if (!facilityInput.trim()) return;

    setHotelData({
      ...hotelData,
      facilities: [...hotelData.facilities, facilityInput],
    });

    setFacilityInput("");
  };

  const removeFacility = (index) => {
    setHotelData({
      ...hotelData,
      facilities: hotelData.facilities.filter((_, i) => i !== index),
    });
  };

  /* ------------------------ Gallery ------------------------ */
  const [galleryInput, setGalleryInput] = useState("");

  const addGalleryImage = () => {
    if (!galleryInput.trim()) return;

    setHotelData({
      ...hotelData,
      galleryImages: [...hotelData.galleryImages, galleryInput],
    });

    setGalleryInput("");
  };

  const removeGalleryImage = (index) => {
    setHotelData({
      ...hotelData,
      galleryImages: hotelData.galleryImages.filter((_, i) => i !== index),
    });
  };

  /* ------------------------ ROOM AVAILABILITY ------------------------ */
  const addRoom = () => {
    setHotelData({
      ...hotelData,
      availability: [
        ...hotelData.availability,
        { roomType: "", pricePerNight: "", roomsAvailable: "" },
      ],
    });
  };

  const updateRoom = (index, field, value) => {
    const updated = [...hotelData.availability];
    updated[index][field] = value;

    setHotelData({ ...hotelData, availability: updated });
  };

  const removeRoom = (index) => {
    setHotelData({
      ...hotelData,
      availability: hotelData.availability.filter((_, i) => i !== index),
    });
  };

  /* ------------------------ SUBMIT ------------------------ */
  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ ...hotelData, _id: item?._id });
  };

  return (
    <form className="add-hotel-pro" onSubmit={handleSubmit}>
      <h2 className="title"> Add New Hotel</h2>

      <div className="grid-2">
        <div>
          <div className="section">
            <h3>Basic Information</h3>

            <input
              type="text"
              name="name"
              placeholder="Hotel Name"
              value={hotelData.name}
              onChange={handleChange}
            />

            <input
              type="text"
              name="location"
              placeholder="Location"
              value={hotelData.location}
              onChange={handleChange}
            />

            <input
              type="text"
              name="brand"
              placeholder="Hotel Brand"
              value={hotelData.brand}
              onChange={handleChange}
            />

            <textarea
              name="description"
              placeholder="Hotel Description"
              value={hotelData.description}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="section">
            <h3>Pricing & Rating</h3>

            <input
              type="number"
              name="currentPrice"
              placeholder="Current Price (₹)"
              value={hotelData.currentPrice}
              onChange={handleChange}
            />

            <input
              type="number"
              name="originalPrice"
              placeholder="Original Price (₹)"
              value={hotelData.originalPrice}
              onChange={handleChange}
            />

            <input
              type="number"
              step="0.1"
              name="reviewRating"
              placeholder="Review Rating (0-5)"
              value={hotelData.reviewRating}
              onChange={handleChange}
            />

            <input
              type="number"
              name="starRating"
              placeholder="Star Rating (1-5)"
              value={hotelData.starRating}
              onChange={handleChange}
            />
          </div>

          <div className="section">
            <h3>Main Image</h3>

            <input
              type="file"
              accept="image/*"
              onChange={handleMainImageUpload}
            />

            {hotelData.image && (
              <img
                src={hotelData.image}
                className="preview-img"
                alt="Main hotel"
              />
            )}
          </div>
        </div>

        <div>
          <div className="section">
            <h3>Gallery Images</h3>

            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleGalleryUpload}
            />

            <div className="gallery-preview">
              {hotelData.galleryImages.map((img, index) => (
                <div className="gallery-item" key={index}>
                  <img src={img} alt="gallery" />
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(index)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="section">
            <h3>Facilities</h3>

            <div className="inline-input">
              <input
                type="text"
                placeholder="Facility (WiFi, Parking)"
                value={facilityInput}
                onChange={(e) => setFacilityInput(e.target.value)}
              />
              <button type="button" onClick={addFacility}>
                Add
              </button>
            </div>

            <div className="chip-container">
              {hotelData.facilities.map((facility, index) => (
                <span key={index} className="chip">
                  {facility}
                  <button onClick={() => removeFacility(index)}>✕</button>
                </span>
              ))}
            </div>
          </div>

          <div className="section">
            <h3>Room Types</h3>

            {hotelData.availability.map((room, index) => (
              <div className="room-card" key={index}>
                <select
                  value={room.roomType}
                  onChange={(e) =>
                    updateRoom(index, "roomType", e.target.value)
                  }
                  className="room-select"
                >
                  <option value="">Select Room Type</option>
                  <option value="Standard Room">Standard Room</option>
                  <option value="Deluxe Room">Deluxe Room</option>
                  <option value="Executive Suite">Executive Suite</option>
                  <option value="Presidential Suite">Presidential Suite</option>
                </select>

                <input
                  type="number"
                  placeholder="Price (₹)"
                  value={room.pricePerNight}
                  onChange={(e) =>
                    updateRoom(index, "pricePerNight", e.target.value)
                  }
                  className="room-input"
                />

                <input
                  type="number"
                  placeholder="Rooms Available"
                  value={room.roomsAvailable}
                  onChange={(e) =>
                    updateRoom(index, "roomsAvailable", e.target.value)
                  }
                  className="room-input"
                />

                <button
                  type="button"
                  className="remove-room-pro"
                  onClick={() => removeRoom(index)}
                >
                  ✕
                </button>
              </div>
            ))}

            <button type="button" className="add-room-pro" onClick={addRoom}>
              + Add Room Type
            </button>
          </div>
        </div>
      </div>

      <button type="submit" className="submit-btn">
        Save Hotel
      </button>
    </form>
  );
};

export default AddHotel;
