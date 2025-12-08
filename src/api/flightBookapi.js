import axios from "axios";

export const addFlightBooking = async (data) => {
  return axios.post("https://localhost:7222/api/FlightBooking/add", data, {
    withCredentials: true, 
  });
};
