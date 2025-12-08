import Card from "../../Cards/Card";
import CardImage from "../../Cards/CardImage";
import CardContent from "../../Cards/CardContent";
import PriceDisplay from "../../Cards/PriceDisplay";
import Rating from "../../Cards/Rating";
import "./../wishlist.css";

const SavedItem = ({ hotel, onRemove, classes = {} }) => {
  if (!hotel || !hotel.id) return null;

  const {
    id,
    name = "Unknown Hotel",
    image = "",
    description = "",
    starRating = 0,
    currentPrice = "",
    badge,
  } = hotel;

  const {
    card = "hotel-card wishlist-card",
    link = "hotel-card-link",
    imageClass = "card-image wishlist-image",
    badgeClass = "hotel-badge wishlist-badge",
    favClass = "favorite-btn wishlist-fav",
    favActive = "active",
    contentClasses = {
      container: "card-content hotel-card-content wishlist-content",
      title: "hotel-title wishlist-title",
      locationClass: "name-location wishlist-meta",
      descriptionClass: "hotel-card-description wishlist-desc",
      ratingRow: "rating-section wishlist-rating-row",
      ratingClass: "star-rating wishlist-stars",
      priceClass: "price-section wishlist-price",
    },
    footer = "card-footer wishlist-footer",
  } = classes;

  const Stars = ({ count }) => (
    <Rating count={count} className={contentClasses.ratingClass} />
  );

  return (
    <div style={{ height: "100%" }}>
      <Card href={`/detail/${id}`} className={card} linkClassName={link}>
        <div className="card-image-container" style={{ position: "relative" }}>
          <CardImage src={image} alt={name} className={imageClass} />
          {badge && <span className={badgeClass}>{badge}</span>}

          <button
            className={favClass}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (typeof onRemove === "function") onRemove(id);
            }}
            aria-label="Remove from wishlist"
            title="Remove from wishlist"
          >
            <i className="fa-solid fa-heart" />
          </button>
        </div>

        <CardContent
          name={name}
          location={""}
          description={description}
          // rating={{ value: Math.round(Number(starRating) || 0) }}
          price={null} 
          classes={{
            ...contentClasses,
            container:
              contentClasses.container || "card-content hotel-card-content",
          }}
        />

        <div className={footer} style={{ paddingTop: 8, paddingBottom: 12 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Stars count={Math.round(Number(starRating) || 0)} />
            </div>

            <div
              className="price-section wishlist-price"
              style={{ textAlign: "right" }}
            >
              <PriceDisplay
                price={{
                  symbol: "₹",
                  amount: currentPrice
                    ? Number(currentPrice).toLocaleString()
                    : "",
                  period: "per night",
                }}
                className="wishlist-price-display"
                priceClass="current-price"
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SavedItem;
