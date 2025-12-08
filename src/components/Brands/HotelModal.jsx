function HotelModal({ hotel, onClose }) {
  if (!hotel) {
    return null;
  }

  const gallery = hotel.gallery || [];
  const amenities = hotel.amenities || [];

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="brands-modal-content">
        <button className="modal-close-btn" onClick={onClose}>
          &times;
        </button>
        <div className="modal-body">
          <h2>{hotel.name}</h2>
          <p>{hotel.description || "No description available."}</p>
          <div className="modal-gallery">
            {gallery.map((img, index) => (
              <img src={img} alt={`Gallery image ${index + 1}`} key={index} />
            ))}
          </div>
          <h3>Amenities</h3>
          <ul className="modal-amenities">
            {amenities.map((amenity) => (
              <li key={amenity}>{amenity}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default HotelModal;
