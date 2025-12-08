// HotelCard.jsx
import React, { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

import Card from ".././Cards/Card";
import CardImage from ".././Cards/CardImage";
import CardContent from ".././Cards/CardContent";
import PriceDisplay from ".././Cards/PriceDisplay";
import RatingStars from "..//Cards/Rating";
import CheckAvailabilityButton from ".././CheckAvailibilty/CheckAvailibilty"; 
import "./place.css"; 

const HotelCard = ({
  hotel = {},
  index = 0,
  showSaveAlert = () => {},
  showMapAlert = () => {},
  classes = {},
}) => {
  const navigate = useNavigate();
  const ref = useRef(null);

  if (!hotel || typeof hotel !== "object") return null;

  const {
    id = "",
    name = "Unknown hotel",
    image = "",
    badge = "",
    description = "",
    starRating = 0,
    reviewRating = 0,
    reviewCount = 0,
    originalPrice,
    currentPrice,
    availability = false,
  } = hotel;

  const {
    card = "hotel-card",
    link = "hotel-card-link",
    imageClass = "card-image",
    imageContainer = "card-image-container",
    badgeClass = "hotel-badge",
    favouriteBtnClass = "favorite-btn",
    favouriteActiveClass = "active",
    contentClasses = {
      container: "card-content",
      title: "hotel-title",
      locationClass: "map-link",
      descriptionClass: "hotel-description",
      ratingRow: "rating-section",
      ratingClass: "star-rating",
      priceClass: "price-section",
    },
    footerClass = "card-footer",
    checkBtnClass = "check-btn",
    availabilityMsgClass = "availability-msg",
  } = classes;

  const [isFav, setIsFav] = useState(false);
  const [availabilityMsg, setAvailabilityMsg] = useState(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    setTimeout(() => {
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, index * 80);
  }, [index]);

  useEffect(() => {
    try {
      const favourites = JSON.parse(localStorage.getItem("favourites")) || [];
      setIsFav(favourites.includes(String(id)));
    } catch (err) {
      setIsFav(false);
    }
  }, [id]);

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      let favourites = JSON.parse(localStorage.getItem("favourites")) || [];
      const sId = String(id);

      if (favourites.includes(sId)) {
        favourites = favourites.filter((f) => f !== sId);
        setIsFav(false);
        showSaveAlert("Removed from Saved", "removed");
      } else {
        favourites.push(sId);
        setIsFav(true);
        showSaveAlert("Added to Saved!", "success");
      }
      localStorage.setItem("favourites", JSON.stringify(favourites));
    } catch (err) {
      console.error("toggleFavorite error", err);
    }
  };

  const handleMapClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    showMapAlert();
  };

  const onCheckAvailability = (e) => {
    e?.preventDefault?.();
    e?.stopPropagation?.();

    if (availability) {
      setAvailabilityMsg({ text: "Available", color: "#2ecc40" });
    } else {
      setAvailabilityMsg({ text: "Not available", color: "#e74c3c" });
    }

    setTimeout(() => {
      if (id) navigate(`/detail/${id}`);
    }, 900);
  };

  return (
    <div
      className={card}
      ref={ref}
      data-id={id}
      data-price={currentPrice}
      data-rating={starRating}
    >
      
      <Link to={id ? `/detail/${id}` : "#"} className={link}>
        <div className={imageContainer}>
          <CardImage src={image} alt={name} className={imageClass} />

          {badge && <span className={badgeClass}>{badge}</span>}

          <button
            className={`${favouriteBtnClass} ${
              isFav ? favouriteActiveClass : ""
            }`.trim()}
            onClick={toggleFavorite}
            aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
          >
            <i className={`${isFav ? "fa-solid" : "fa-regular"} fa-heart`} />
          </button>
        </div>

        <div className={contentClasses.container}>
          <div className="card-header">
            <h3 className={contentClasses.title}>{name}</h3>
            <a
              href="#"
              className={contentClasses.locationClass}
              onClick={handleMapClick}
            >
              <i className="fa-solid fa-location-dot"></i> Show on map
            </a>
          </div>

          <div className={contentClasses.descriptionClass}>
            <p>{description}</p>
          </div>

          <div className={contentClasses.ratingRow}>
            <div className={contentClasses.ratingClass}>
              <RatingStars count={Math.round(Number(starRating) || 0)} />
            </div>
            <span className="rating-text">
              {reviewRating} ({reviewCount} reviews)
            </span>
          </div>

          <div className={footerClass}>
            <div className={contentClasses.priceClass}>
              {originalPrice ? (
                <span className="original-price">
                  ₹{Number(originalPrice).toLocaleString()}
                </span>
              ) : null}
              <span className="current-price">
                ₹{currentPrice ? Number(currentPrice).toLocaleString() : ""}
              </span>
              <span className="price-period">per night</span>
            </div>

            <div className="btn-msg">
              <button className={checkBtnClass} onClick={onCheckAvailability}>
                Check Availability
              </button>

              {availabilityMsg && (
                <div
                  className={availabilityMsgClass}
                  style={{ color: availabilityMsg.color }}
                >
                  {availabilityMsg.text}
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default HotelCard;
