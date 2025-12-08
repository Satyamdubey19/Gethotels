import SavedItem from "../SavedItems/saveItems";

const SavedList = ({ hotels = [], onRemove }) => {
  const wishlistClasses = {
    card: "hotel-card wishlist-card",
    link: "hotel-card-link",
    imageClass: "card-image wishlist-image",
    badgeClass: "hotel-badge wishlist-badge",
    favClass: "favorite-btn wishlist-fav",
    favActive: "active",
    contentClasses: {
      container: "card-content hotel-card-content wishlist-content",
      title: "hotel-title wishlist-title",
      locationClass: "name-location wishlist-meta",
      descriptionClass: "hotel-card-description wishlist-desc",
      ratingRow: "rating-section wishlist-rating-row",
      ratingClass: "star-rating wishlist-stars",
      priceClass: "price-section wishlist-price",
    },
    footer: "card-footer wishlist-footer",
  };

  return (
    <div className="saved-container">
      <div
        className="saved-list"
        id="saved-list"
        style={{
          display: "grid",
          gap: "1.25rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
        }}
      >
        {hotels.map((hotel) => (
          <SavedItem
            key={hotel.id}
            hotel={hotel}
            onRemove={onRemove}
            classes={wishlistClasses}
          />
        ))}
      </div>
    </div>
  );
};

export default SavedList;
