import axios from "axios";

const API_URL = "https://localhost:7222/api/hotel";

export const addHotel = async (hotel) => {
  try {
    console.log(" Sending payload to backend:", hotel);

    const res = await axios.post(`${API_URL}/create`, hotel, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    console.log(" Hotel Saved Successfully:", res.data);
    return res.data;
  } catch (err) {

    if (err.response) {
      console.error(" BACKEND ERROR MESSAGE:", err.response.data);
      console.error("BACKEND STATUS:", err.response.status);
      console.error(" BACKEND HEADERS:", err.response.headers);
    } else if (err.request) {
      console.error(
        " REQUEST SENT BUT NO RESPONSE (Network/CORS):",
        err.request
      );
    } else {
      console.error(" ERROR SETTING UP REQUEST:", err.message);
    }

    throw err;
  }
};
