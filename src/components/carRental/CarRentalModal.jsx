import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";

const calculatePrice = (basePrice, timing) => {
  if (!basePrice) return "—";
  if (timing === "hourly") return Math.round(basePrice / 10);
  if (timing === "five-day") return Math.round(basePrice * 4.5);
  return Math.round(basePrice);
};

const getFocusableElements = (container) => {
  if (!container) return [];
  return Array.from(
    container.querySelectorAll(
      "a[href], area[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), iframe, object, embed, [tabindex], [contenteditable]"
    )
  ).filter((el) => el.getAttribute("tabindex") !== "-1");
};

const CarRentalModalContent = ({
  vehicle = {},
  searchDates = {},
  onClose = () => {},
}) => {
  const navigate = useNavigate();
  const modalRef = useRef(null);
  const [bookingDetails, setBookingDetails] = useState({
    dropLocation: "",
    timing: "daily",
    fromDate: searchDates.startDate || "",
    toDate: searchDates.endDate || "",
  });
  const [mainImage, setMainImage] = useState(vehicle?.imageUrl ?? "");
  const [gallery] = useState(
    vehicle?.galleryImageUrls &&
      Array.isArray(vehicle.galleryImageUrls) &&
      vehicle.galleryImageUrls.length
      ? vehicle.galleryImageUrls
      : vehicle?.imageUrl
      ? [vehicle.imageUrl]
      : []
  );
  useEffect(() => {
    setBookingDetails((prev) => ({
      ...prev,
      fromDate: searchDates.startDate || prev.fromDate,
      toDate: searchDates.endDate || prev.toDate,
    }));
    setMainImage(vehicle?.imageUrl ?? "");
  }, [vehicle, searchDates]);

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const container = modalRef.current;
    const focusable = getFocusableElements(container);
    if (focusable.length) focusable[0].focus();

    const handleKey = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
      if (e.key === "Tab") {
        const focusableNow = getFocusableElements(container);
        if (!focusableNow.length) return;
        const first = focusableNow[0];
        const last = focusableNow[focusableNow.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKey, true);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKey, true);
      document.body.style.overflow = originalOverflow;
      if (previouslyFocused && previouslyFocused.focus)
        previouslyFocused.focus();
    };
  }, [onClose]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setBookingDetails((prev) => ({ ...prev, [id]: value }));
  };

  const handleBooking = () => {
    if (!bookingDetails.dropLocation) {
      alert("Please enter a drop location.");
      return;
    }

    const payload = {
      vehicle: {
        id: vehicle?.id ?? null,
        name: vehicle?.name ?? "",
        price: vehicle?.price ?? 0,
        image: vehicle?.imageUrl ?? "",
      },
      bookingDetails: {
        ...bookingDetails,
        vehicleId: vehicle?.id ?? null,
        vehicleName: vehicle?.name ?? "",
      },
      meta: {
        createdAt: new Date().toISOString(),
      },
    };

    navigate("/bookingForm", { state: { payload } });
  };

  const onBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="modal-backdrop modal-fade-in"
      onMouseDown={onBackdropClick}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="modal modal-slide-up"
        ref={modalRef}
        role="document"
        aria-labelledby="modal-title"
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ×
        </button>

        <div className="modal-left">
          <div className="modal-heading">
            <h2 id="modal-title">{vehicle?.name ?? "Vehicle"}</h2>
            <div className="subtitle">
              <span className="seats">{vehicle?.seating ?? "—"} seats</span>
              <span className="dot">•</span>
              <span className="fuel">{vehicle?.fuel ?? "—"}</span>
              <span className="dot">•</span>
              <span className="trans">{vehicle?.transmission ?? "—"}</span>
            </div>
          </div>

          <div className="gallery">
            <div className="main-image">
              <img
                src={mainImage || "/assets/img/placeholder.png"}
                alt={vehicle?.name ?? "vehicle"}
              />
            </div>
            {gallery.length > 1 && (
              <div className="thumbs">
                {gallery.map((src, idx) => (
                  <button
                    key={idx}
                    className={`thumb ${mainImage === src ? "active" : ""}`}
                    onClick={() => setMainImage(src)}
                    aria-label={`View image ${idx + 1}`}
                  >
                    <img
                      src={src}
                      alt={`${vehicle?.name ?? "vehicle"} ${idx + 1}`}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="about-vehicle">
            <h4>About This Vehicle</h4>
            <p>{vehicle?.description ?? "No description available."}</p>
          </div>
          <div className="about-vehicle">
            <h4>Location</h4>
            <p>{vehicle?.location ?? "No description available."}</p>
          </div>

          <div className="specification">
            <h4>Specifications</h4>
            <div className="specification-container">
              <div className="specification-details">
                <span>Engine</span>
                <span>{vehicle?.engine ?? "—"}</span>
              </div>
              <div className="specification-details">
                <span>Mileage</span>
                <span>{vehicle?.mileage ?? "—"}</span>
              </div>
              <div className="specification-details">
                <span>Boot</span>
                <span>{vehicle?.boot ?? "—"}</span>
              </div>
              <div className="specification-details">
                <span>Fuel</span>
                <span>{vehicle?.fuel ?? "—"}</span>
              </div>
            </div>
          </div>
        </div>

        <aside className="modal-right">
          <div className="price-box sticky-right">
            <div className="price-row">
              <div>
                <div className="price-amount">₹{vehicle?.price ?? "—"}</div>
                <div className="price-sub">/ day</div>
              </div>
              <div className="rating">★ {vehicle?.rating ?? "4.5"}</div>
            </div>

            <div className="Vehicle-pricing">
              <p>Choose Timing</p>
              <select
                id="timing"
                className="form-input"
                value={bookingDetails.timing}
                onChange={handleChange}
              >
                <option value="hourly">Hourly</option>
                <option value="daily">Daily</option>
                <option value="five-day">Five Day</option>
              </select>

              <div style={{ marginTop: 12 }}>
                <label htmlFor="fromDate">From</label>
                <input
                  id="fromDate"
                  type="date"
                  className="form-input"
                  value={bookingDetails.fromDate}
                  onChange={handleChange}
                />
              </div>
              <div style={{ marginTop: 12 }}>
                <label htmlFor="toDate">To</label>
                <input
                  id="toDate"
                  type="date"
                  className="form-input"
                  value={bookingDetails.toDate}
                  onChange={handleChange}
                />
              </div>

              <div style={{ marginTop: 12 }}>
                <label htmlFor="dropLocation">Drop Location</label>
                <input
                  id="dropLocation"
                  type="text"
                  className="form-input"
                  placeholder="Drop location"
                  value={bookingDetails.dropLocation}
                  onChange={handleChange}
                />
              </div>

              <button
                style={{ marginTop: 14 }}
                className="btn"
                onClick={handleBooking}
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

const CarRentalModal = (props) => {
  if (typeof document === "undefined") return null;
  return createPortal(<CarRentalModalContent {...props} />, document.body);
};

export default CarRentalModal;
