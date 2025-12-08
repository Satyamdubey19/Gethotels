import React, { useState, useEffect } from "react";
import { getCurrentUser } from "../../api/profileapi";
import { getMyWishlist, addToWishlist, removeFromWishlist } from "../../api/Wishlist";

const HeroSection = ({ data }) => {
  const [isFavorited, setIsFavorited] = useState(false);
  const hotel = data;

  useEffect(() => {
    const checkIfFavorited = async () => {
      try {
        const user = await getCurrentUser();
        if (!user) return;

        const res = await getMyWishlist();
        const hotelIds = res.data || [];

        const isSaved = hotelIds.includes(hotel.id);
        setIsFavorited(isSaved);

      } catch (err) {
        console.error("Error fetching wishlist:", err);
      }
    };

    if (hotel?.id) {
      checkIfFavorited();
    }
  }, [hotel]);

  

   const handleFavoriteClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      if (!isFavorited) {
        await addToWishlist(hotel.id);
        setIsFavorited(true);
      } else {
        await removeFromWishlist(hotel.id);
        setIsFavorited(false);
      }
    } catch (err) {
      console.error("Error updating wishlist:", err);
      alert("Could not update wishlist. Try again.");
    }
  };


  const iconClass = isFavorited
    ? "fa-solid fa-heart active"
    : "fa-solid fa-heart";

  if (!hotel) {
    return (
      <section className="dp-hero">
        <div className="dp-body">
          <div className="dp-hero-header">
            <div className="dp-naming">
              <h1>Loading...</h1>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="dp-hero">
      <div className="dp-body">
        <div className="dp-hero-header">
          <div className="dp-naming">
            <h1 id="hotel-name">{hotel.name}</h1>
            <p id="hotel-location" className="dp-muted">
              {hotel.location}
            </p>
          </div>
          <div className="dp-actions">
            <a
              href="#"
              className="dp-action-btn dp-wishlist-btn"
              aria-label="Save to wishlist"
              onClick={handleFavoriteClick}
            >
              <i className={iconClass}></i>
            </a>
            <div className="dp-share-container">
              <a href="#" className="dp-action-btn dp-share">
                <i className="fa-solid fa-share"></i>
              </a>
            </div>
            <a
              href="policies.html"
              className="dp-action-btn"
              aria-label="View policies"
            >
              <i className="fa-solid fa-file-contract"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
