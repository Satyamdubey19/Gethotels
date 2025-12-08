import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

const ActivityModal = ({ isOpen, onClose, activity, selectedDate }) => {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !activity) {
    return null;
  }

  const params = new URLSearchParams({
    activity: activity.title,
    location: activity.location,
    image: activity.image,
    duration: activity.duration,
    date: selectedDate || "",
    category: activity.category,
    price: activity.price,
  }).toString();

  return (
    <div id="activityModal" className="modal" style={{ display: "block" }}>
      {" "}
      {/* */}
      <div className="modal-content" ref={modalRef}>
        <span id="closeModal" className="close" onClick={onClose}>
          {" "}
          {/* */}
          &times;
        </span>
        <div id="modal-body">
          <div className="modal-header">
            <h2>{activity.title}</h2>
          </div>
          <div className="modal-grid">
            <div className="modal-image-container">
              <img
                src={activity.image}
                alt={activity.title}
                className="modal-image"
              />
            </div>
            <div className="modal-details">
              <p>
                <strong>Description:</strong> {activity.description}
              </p>
              <p>
                <strong>Location:</strong> {activity.location}
              </p>
              <p>
                <strong>Price:</strong> {activity.price} {activity.currency} per
                person
              </p>
              <p>
                <strong>Category:</strong> {activity.category}
              </p>
              <p>
                <strong>Duration:</strong> {activity.duration}
              </p>
              <p>
                <strong>Difficulty:</strong> {activity.difficulty}
              </p>
            </div>
          </div>
          <div className="modal-extra-info">
            <h3>Includes</h3>
            <p>{activity.includes.join(", ")}</p>
            <h3>Warnings</h3>
            <ul>
              {activity.warnings.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
            <h3>Safety Tips</h3>
            <ul>
              {activity.safety.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>

          <Link
            to={`/ActivityPayment?${params}`}
            className="btn-primary modal-book-btn"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ActivityModal;
