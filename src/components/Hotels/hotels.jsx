import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./hotels.css";
import { getHotelsByLocation } from "../../api/hotels.js";

import Header from "../Header/header.jsx";
import Footer from "../Footer/footer.jsx";
import Filter from "../Filter/filter.jsx";
import HotelCard from "./HotelCards/hotelcards.jsx";
import SearchSection from "../SearchSection/searchSection.jsx";

const Hotels = ({ data }) => {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const cityFromUrl = query.get("city");

  const [allHotels, setAllHotels] = useState([]);
  const [searchParams, setSearchParams] = useState({
    destination: "Mussoorie",
    checkin: "",
    checkout: "",
  });

  const [filters, setFilters] = useState({
    price: 25000,
    ratings: [],
    properties: [],
    amenities: [],
    guestRating: 0,
  });
  const [sortOption, setSortOption] = useState("recommended");

  useEffect(() => {
    const routeState = location.state || {};
    const storedDest = localStorage.getItem("searchDestination");
    const storedCheckin = localStorage.getItem("searchCheckin");
    const storedCheckout = localStorage.getItem("searchCheckout");

    setSearchParams({
      destination: cityFromUrl
        ? cityFromUrl.trim()
        : routeState.destination || storedDest || "Mussoorie",

      checkin: routeState.checkin || storedCheckin || "",
      checkout: routeState.checkout || storedCheckout || "",
    });
  }, [location, cityFromUrl]);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const result = await getHotelsByLocation(searchParams.destination);
        if (mounted) setAllHotels(Array.isArray(result) ? result : []);
      } catch (err) {
        console.error("Error fetching hotels:", err);
        if (mounted) setAllHotels([]);
      }
    };

    load();
    return () => {
      mounted = false;
    };
  }, [searchParams.destination]);

  const handleSearchChange = ({ destination, checkin, checkout }) => {
    setSearchParams({
      destination: destination.trim(),
      checkin: checkin,
      checkout: checkout,
    });
    localStorage.setItem("searchDestination", destination);
    localStorage.setItem("searchCheckin", checkin);
    localStorage.setItem("searchCheckout", checkout);
  };

  const hotelsInCity = Array.isArray(allHotels) ? allHotels : [];
  const displayedHotels = hotelsInCity.filter((hotel = {}) => {
    const { price, ratings, properties, amenities, guestRating } = filters;
    const currentPrice = Number(hotel.currentPrice || 0);
    if (currentPrice > price) return false;
    if (ratings.length > 0 && !ratings.includes(Number(hotel.starRating)))
      return false;
    if (
      properties.length > 0 &&
      !(hotel.propertyType || "")
        .toString()
        .toLowerCase()
        .split(",")
        .some((p) => properties.includes(p.trim()))
    )
      return false;
    if (
      amenities.length > 0 &&
      !amenities.every((amenity) =>
        (hotel.amenities || [])
          .map((a) => a.toString().toLowerCase())
          .some((ha) => ha.includes(amenity.toString().toLowerCase()))
      )
    )
      return false;
    if (Number(hotel.reviewRating || 0) < guestRating) return false;
    return true;
  });

  if (sortOption === "price-low") {
    displayedHotels.sort(
      (a, b) => (Number(a.currentPrice) || 0) - (Number(b.currentPrice) || 0)
    );
  } else if (sortOption === "price-high") {
    displayedHotels.sort(
      (a, b) => (Number(b.currentPrice) || 0) - (Number(a.currentPrice) || 0)
    );
  } else if (sortOption === "rating") {
    displayedHotels.sort(
      (a, b) => (Number(b.reviewRating) || 0) - (Number(a.reviewRating) || 0)
    );
  }

  const handleFilterChange = (filterName, value) =>
    setFilters((prev) => ({ ...prev, [filterName]: value }));
  const handleClearFilters = () =>
    setFilters({
      price: 25000,
      ratings: [],
      properties: [],
      amenities: [],
      guestRating: 0,
    });

  const defaultCardClasses = {
    card: "hotel-card",
    link: "hotel-card-link",
    image: "card-image",
    favourite: "favorite-btn",
    favouriteActive: "active",
    content: {
      container: "card-content hotel-card-content",
      title: "hotel-title",
      locationClass: "name-location",
      descriptionClass: "hotel-card-description",
      ratingRow: "rating-section",
      ratingClass: "star-rating",
      priceClass: "price-section",
    },
    footer: "card-footer",
  };

  return (
    <>
      <Header headerData={data?.header} />

      <SearchSection onSearchChange={handleSearchChange} />

      <div className="content-layout body-container">
        <Filter
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={handleClearFilters}
        />

        <section className="results-section">
          <div className="results-header">
            <div className="results-count">
              <strong>{displayedHotels.length} hotels</strong> found in{" "}
              {searchParams.destination}
            </div>

            <select
              className="sort-dropdown"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="recommended">Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Guest Rating</option>
            </select>
          </div>

          <div className="hotel-grid">
            {displayedHotels.length > 0 ? (
              displayedHotels.map((hotel, index) =>
                hotel ? (
                  <div
                    key={hotel._id ?? hotel.id ?? `hotel-${index}`}
                    style={{
                      animation: `fadeIn 0.5s ease-out ${index * 0.06}s`,
                    }}
                  >
                    <HotelCard hotel={hotel} classes={defaultCardClasses} />
                  </div>
                ) : null
              )
            ) : (
              <p>No hotels found matching your criteria.</p>
            )}
          </div>
        </section>
      </div>

      <Footer footerData={data?.footer} />
    </>
  );
};

export default Hotels;
