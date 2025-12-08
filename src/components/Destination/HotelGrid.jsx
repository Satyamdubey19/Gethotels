import React from "react";
import HotelCard from "./HotelCard";

const HotelGrid = ({ hotels = [], showSaveAlert, showMapAlert }) => {
  if (!Array.isArray(hotels) || hotels.length === 0) {
    return <p>No hotels found for this destination.</p>;
  }

  const defaultClasses = {
    card: "hotel-card",
    link: "hotel-card-link",
    imageClass: "card-image",
    imageContainer: "card-image-container",
    badgeClass: "hotel-badge",
    favouriteBtnClass: "favorite-btn",
    favouriteActiveClass: "active",
    contentClasses: {
      container: "card-content",
      title: "hotel-title",
      locationClass: "map-link",
      descriptionClass: "hotel-description",
      ratingRow: "rating-section",
      ratingClass: "star-rating",
      priceClass: "price-section",
    },
    footerClass: "card-footer",
    checkBtnClass: "check-btn",
    availabilityMsgClass: "availability-msg",
  };

  return (
    <div className="hotel-grid" id="hotelGrid">
      {hotels.map((hotel, idx) => (
        <HotelCard
          key={hotel?.id ?? `hotel-${idx}`}
          hotel={hotel}
          index={idx}
          showSaveAlert={showSaveAlert}
          showMapAlert={showMapAlert}
          classes={defaultClasses}
        />
      ))}
    </div>
  );
};

export default HotelGrid;
