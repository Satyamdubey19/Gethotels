import { Link } from "react-router-dom";

const findHotelById = (allHotels, id) => {
  if (!allHotels) return null;
  const collections = Array.isArray(allHotels) ? { all: allHotels } : allHotels;

  for (const cityHotels of Object.values(collections)) {
    if (!Array.isArray(cityHotels)) continue;
    const found = cityHotels.find((h) => {
      if (h?._id && String(h._id) === String(id)) return true;
      if (h?.id && String(h.id) === String(id)) return true;
      return false;
    });
    if (found) return found;
  }
  return null;
};

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);

const MightLike = ({ currentHotel, allHotels }) => {
  if (!currentHotel || !allHotels || !currentHotel.moreYouMightLike) {
    return (
      <section className="dp-more-hotels-section">
        <div className="dp-body">
          <h2>More You Might Like</h2>
          <div className="dp-destination-list" id="more-hotels-list">
            <p>Loading recommendations...</p>
          </div>
        </div>
      </section>
    );
  }

  const recommendedIds = currentHotel.moreYouMightLike || [];

  const recommendedHotels = recommendedIds
    .map((id) => findHotelById(allHotels, id))
    .filter((hotel) => hotel !== null);

  if (recommendedHotels.length === 0) {
    return (
      <section className="dp-more-hotels-section">
        <div className="dp-body">
          <h2 className="dp-section-title">More You Might Like</h2>
          <div className="dp-destination-list" id="more-hotels-list">
            <p>No recommendations available.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="dp-more-hotels-section">
      <div className="dp-body">
        <h2 className="dp-section-title">More You Might Like</h2>
        <div className="dp-destination-list" id="more-hotels-list">
          {recommendedHotels.map((hotel) => (
            <div className="dp-destination-item" key={hotel._id ?? hotel.id}>
              <Link to={`/detail/${hotel._id ?? hotel.id}`}>
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  className="dp-destination-image"
                />
                <div className="dp-hotel-info">
                  <h4>{hotel.name}</h4>
                  <p className="dp-description">
                    {formatPrice(hotel.currentPrice)} per night
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MightLike;
