import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "../../Cards/Card";
import CardImage from "../../Cards/CardImage";
import HotelCardContent from "../../Cards/CardContent";
import FavouriteButton from "../../FavouriteButton/FavourtieButton";
import "./../hotels.css";

const HotelCard = ({ hotel, classes = {} }) => {
  const navigate = useNavigate();
  const [showAvailability, setShowAvailability] = useState(false);

  if (!hotel || typeof hotel !== "object") {
    console.warn("HotelCard received invalid hotel:", hotel);
    return null;
  }

  const {
    _id,
    id = "",
    image = "",
    name = "Unknown hotel",
    badge,
    description = "",
    starRating = 0,
    currentPrice,
    availability = false,
    location = "",
  } = hotel;

  const hotelIdForRoute = _id ?? id; 

  const {
    card = "",
    link = "hotel-card-link",
    image: imageClass = "",
    favourite = "favorite-btn",
    favouriteActive = "active",
    content = {},
    footer = "card-footer",
  } = classes;

  const priceObj = {
    symbol: "₹",
    amount: currentPrice ? Number(currentPrice).toLocaleString() : "",
    period: "per night",
  };

  return (
    <Card
      href={hotelIdForRoute ? `/detail/${hotelIdForRoute}` : "#"}
      className={card}
      linkClassName={link}
    >
      <div className="card-image-container">
        <CardImage src={image} alt={name} className={imageClass} />
        {badge && <span className="hotel-badge">{badge}</span>}
        <FavouriteButton
          hotelId={hotelIdForRoute}
          className={favourite}
          activeClass={favouriteActive}
        />
      </div>

      <HotelCardContent
        name={name}
        location={location}
        description={description}
        rating={{ value: Math.round(Number(starRating) || 0) }}
        price={priceObj}
        classes={content}
      />

      <div className={footer}>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: "1rem",
            width: "100%",
          }}
        >
          <div className="btn-msg">
            <button
              className="check-btn"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setShowAvailability(true);
                setTimeout(() => {
                  if (hotelIdForRoute) navigate(`/detail/${hotelIdForRoute}`);
                }, 700);
              }}
            >
              Check Availability
            </button>

            {showAvailability && (
              <div
                className="available-msg"
                style={{
                  color: availability ? "#2ecc40" : "#e74c3c",
                  margin: "auto",
                }}
              >
                {availability ? "Available" : "Not available"}
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default HotelCard;
