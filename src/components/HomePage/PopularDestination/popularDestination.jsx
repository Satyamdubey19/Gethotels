import { useNavigate } from "react-router-dom";
import { getHotelsByLocation } from "../../../api/hotels"; 

const PopularDestination = ({ destination }) => {
  const { heading, destinations } = destination;
  const navigate = useNavigate();

  const openDestinationHotels = async (city) => {
    try {
      const hotels = await getHotelsByLocation(city);
      console.log("Hotels fetched for", city, hotels);

      navigate(`/hotels?city=${encodeURIComponent(city)}`);
    } catch (error) {
      console.error("Error loading hotels:", error);
      alert("Failed to load hotels. Please try again.");
    }
  };

  return (
    <section>
      <div className="body-container">
        <div className="popular-Destination-container">
          <h1 id="Popular-Destination-Places">Popular Destination Places</h1>

          <div className="popular-destination-list" id="popular-destination-container">
            {destinations.map((dest) => (
              <div
                key={dest.name}
                className="destination-Places-item"
                id="destination-card"
                onClick={() => openDestinationHotels(dest.name)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={dest.imgSrc}
                  alt={dest.alt}
                  className="popular-destination-image"
                />
                <h4 className="name">{dest.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularDestination;
