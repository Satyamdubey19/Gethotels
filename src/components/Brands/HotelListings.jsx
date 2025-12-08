import React from "react";
import BrandCard from "./HotelCard";

function HotelListings({ brandName, hotels = [], favorites = [], onOpenModal = () => {}, onToggleFavorite = () => {} }) {
  return (
    <section>
      <div className="hotel-listings-container">
        <h2 className="listings-title" id="listings-title">{`Featured ${brandName} Properties`}</h2>

        <div className="results-grid" id="result-container">
          {hotels.length === 0 ? (
            <p>No hotels found matching your criteria.</p>
          ) : (
            hotels.map((hotel) => (
              <BrandCard
                key={hotel.id}
                hotel={hotel}
                isFavorite={favorites.includes(String(hotel.id))}
                onOpen={onOpenModal}
                onToggleFavorite={onToggleFavorite}
                classes={{
                  card: "hotel-card",
                  imageContainer: "hotel-card__image-container",
                  imageClass: "hotel-card__image",
                  favClass: "hotel-card__favorite",
                  favActive: "liked",
                  details: "hotel-card__details",
                  rating: "hotel-card__rating",
                  title: "hotel-card__title",
                  locationClass: "hotel-card__location",
                  amenitiesClass: "hotel-card__amenities",
                  priceWrap: "hotel-card__price",
                  btnClass: "hotel-card__button",
                }}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
}

export default HotelListings;
