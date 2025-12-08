import axios from "axios";

export const addToWishlist = async (hotelId) => {
  try {
    const response = await axios.post(
      `/api/wishlist/add/${hotelId}`,
      {},
      { withCredentials: true }
    );

    return response.data;
  } catch (err) {
    console.error("Error adding to Wishlist", err);
    throw err;
  }
};

export const removeFromWishlist = async (hotelId) => {
  try {
    const response = await axios.post(
       `/api/wishlist/remove/${hotelId}`,
      {},
      {
        withCredentials: true,
      }
    );
    return response.data;
  } catch (err) {
    console.error("Error removing from Wishlist", err);
    throw err;
  }
};



export const getMyWishlist = () => {
  return axios.get(`/api/wishlist/wish`, { withCredentials: true });
};