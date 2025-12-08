import React, { useEffect, useState } from "react";
import { addToWishlist, removeFromWishlist } from "../../api/Wishlist";
import { getCurrentUser } from "../../api/profileapi";
import { getMyWishlist } from "../../api/Wishlist";


const FavourtieButton = ({
  hotelId,
  className = "favorite-btn",
  activeClass = "active",
  onChanged,
}) => {
  const [isFavorited, setIsFavorited] = useState(false);
  const [user, setUser] = useState(null);

 useEffect(() => {
  const fetchData = async () => {
    try {
      const userRes = await getCurrentUser();
      setUser(userRes.data);

      const wishlistRes = await getMyWishlist();
      const wishlist = wishlistRes.data || [];

      // 3. Check if hotel is in wishlist
      setIsFavorited(wishlist.includes(hotelId));
    } catch (err) {
      setUser(null);
      setIsFavorited(false);
    }
  };

  fetchData();
}, [hotelId]);


  const handleFavoriteClick = async (e) => {
    e.preventDefault();

    if (!user) {
      alert("Please login to add favorites");
      return;
    }

    try {
      if (isFavorited) {
        await removeFromWishlist(hotelId);
        setIsFavorited(false);
      } else {
        await addToWishlist(hotelId);
        setIsFavorited(true);
      }
    } catch (err) {
      console.error("Error updating wishlist:", err);
    }
  };

  const classes = `${className} ${isFavorited ? activeClass : ""}`.trim();
  const iconClass = isFavorited ? "fa-solid fa-heart" : "fa-regular fa-heart";

  return (
    <button
      className={classes}
      onClick={handleFavoriteClick}
      aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
      type="button"
    >
      <i className={iconClass} />
    </button>
  );
};

export default FavourtieButton;
