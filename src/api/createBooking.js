import axios from "axios";

export const createBooking = async (bookingData) => {
  return axios.post(
    "https://localhost:7222/api/HotelBooking/create",
    bookingData,
    { withCredentials: true }
  );
};


