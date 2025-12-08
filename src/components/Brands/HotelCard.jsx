import React from "react";
import { Link } from "react-router-dom";
import Card from ".././Cards/Card";
import CardImage from ".././Cards/CardImage";
import CardContent from ".././Cards/CardContent";
import PriceDisplay from ".././Cards/PriceDisplay";
import Rating from ".././Cards/Rating";
import FavouriteButton from ".././FavouriteButton/FavourtieButton"; 
import "./brands.css";


const BrandCard = ({ hotel = {}, isFavorite = false, onOpen = () => {}, onToggleFavorite = () => {}, classes = {} }) => {
  if (!hotel || !hotel.id) return null;

  const {
    id,
    name = "Untitled",
    image = "",
    description = "",
    starRating = 0,
    reviewRating = 0,
    reviewCount = 0,
    amenities = [],
    currentPrice,
    location = "",
    badge,
  } = hotel;

  const {
    card = "hotel-card",
    imageContainer = "hotel-card__image-container",
    imageClass = "hotel-card__image",
    favClass = "hotel-card__favorite",
    favActive = "liked",
    details = "hotel-card__details",
    rating = "hotel-card__rating",
    title = "hotel-card__title",
    locationClass = "hotel-card__location",
    amenitiesClass = "hotel-card__amenities",
    priceWrap = "hotel-card__price",
    btnClass = "hotel-card__button",
  } = classes;

  const shortDesc = description ? description : "";
  const clipDesc = shortDesc; // CardContent will clamp if you use the classes for truncation

  // render up to 4 amenity icons (reuse your helper or simple map)
  const amenityIcons = (amenities || []).slice(0, 4);

  return (
    <div className={card} data-id={id}>
      <div className={imageContainer} onClick={() => onOpen(hotel)} style={{ cursor: "pointer" }}>
        <CardImage src={image} alt={name} className={imageClass} />
        {badge && <span className="card-badge">{badge}</span>}

        {/* FavouriteButton handles per-user saving; pass onChanged to bubble up if needed */}
        <FavouriteButton
          hotelId={id}
          className={favClass}
          activeClass={favActive}
          onChanged={() => onToggleFavorite(id)}
        />
      </div>

      <div className={details}>
        <div className={rating}>
          <Rating count={Math.round(Number(starRating) || 0)} />
          <span className="rating-text">
            {reviewRating} ({reviewCount} reviews)
          </span>
        </div>

        <h3 className={title}>{name}</h3>

        {location && <p className={locationClass}><i className="fa-solid fa-map-marker-alt"></i> {location}</p>}

        <div className={amenitiesClass}>
          {amenityIcons.map((a) => (
            <span key={a} title={a}><i className={`fa-solid fa-circle`}></i></span>
          ))}
        </div>

        <div className={priceWrap}>
          <span className="price-amount">{currentPrice ? `₹${Number(currentPrice).toLocaleString()}` : "-"}</span>
          <span className="price-period">/ night</span>
        </div>

        <div style={{ marginTop: "0.6rem" }}>
          <Link to={`/detail/${id}`} className={btnClass}>View Details</Link>
        </div>
      </div>
    </div>
  );
};

export default BrandCard;
