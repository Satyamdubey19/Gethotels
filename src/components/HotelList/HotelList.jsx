import { useEffect, useState } from "react";
import axios from "axios";

export default function HotelsList() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("/api/hotel")
      .then((res) => {
        console.log("Hotels from backend:", res.data);
        setHotels(res.data);
      })
      .catch((err) => {
        console.error("Error loading hotels:", err);
        setError("Failed to load hotels");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <h2>Loading hotels...</h2>;
  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;

  return (
    <div>
      <h1>Available Hotels</h1>

      {hotels.length === 0 && <p>No hotels found.</p>}

      <ul>
        {hotels.map((h) => (
          <li key={h.id || h._id}>
            <strong>{h.name}</strong> – {h.location} (⭐ {h.starRating})
          </li>
        ))}
      </ul>
    </div>
  );
}
