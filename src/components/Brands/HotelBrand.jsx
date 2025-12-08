import React, { useState, useEffect } from "react";
import Header from "../Header/header";
import Footer from "../Footer/footer";
import BrandHeader from "./BrandHeader";
import SearchForm from "./SearchForm";
import HotelListings from "./HotelListings";
import HotelModal from "./HotelModal";
import SaveAlert from "./SaveAlert";
import { useParams } from "react-router-dom";
import "./brands.css";

function HotelBrandPage({ data }) {
  const { brandName } = useParams();
  const [currentBrandHotels, setCurrentBrandHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [modalHotel, setModalHotel] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: "", type: "" });

  const [currentUser, setCurrentUser] = useState(null);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const loggedInUser = users.find((user) => user.isUserLoggedIn === true);

    if (loggedInUser) {
      setCurrentUser(loggedInUser);
      setFavorites(loggedInUser.favorites || []);
    } else {
      setCurrentUser(null);
      setFavorites([]);
    }

    async function loadData() {
      try {
        const response = await fetch("/locationHotel.json");
        const allHotelsData = await response.json();

        if (brandName === "Hotels") return;

        let brandHotels = [];
        for (const location in allHotelsData) {
          if (allHotelsData.hasOwnProperty(location)) {
            const hotelsInLocation = allHotelsData[location];
            const filtered = hotelsInLocation.filter(
              (hotel) => hotel.brand === brandName
            );
            brandHotels = brandHotels.concat(filtered);
          }
        }

        setCurrentBrandHotels(brandHotels);
        setFilteredHotels(brandHotels);
      } catch (error) {
        console.error("Failed to load hotel data:", error);
      }
    }

    if (brandName) {
      loadData();
    }
  }, [brandName]);

  const handleSearch = (searchTerm) => {
    const term = searchTerm.toLowerCase().trim();
    const filtered = currentBrandHotels.filter((hotel) => {
      const nameMatch = hotel.name.toLowerCase().includes(term);
      const locationMatch = hotel.location.toLowerCase().includes(term);
      return nameMatch || locationMatch;
    });
    setFilteredHotels(filtered);
  };

  const showAlert = (message, type) => {
    setAlert({ show: true, message, type });
    setTimeout(() => {
      setAlert({ show: false, message: "", type: "" });
    }, 2000);
  };

  const handleToggleFavorite = (hotelId) => {
    if (!currentUser) {
      showAlert("Please log in to save to your wishlist.", "removed");
      return;
    }

    const idStr = String(hotelId);
    let newFavorites;

    if (favorites.includes(idStr)) {
      newFavorites = favorites.filter((id) => id !== idStr);
      showAlert("Removed from Wishlist", "removed");
    } else {
      newFavorites = [...favorites, idStr];
      showAlert("Added to Wishlist!", "success");
    }

    setFavorites(newFavorites);

    try {
      const users = JSON.parse(localStorage.getItem("users")) || [];

      const userIndex = users.findIndex(
        (user) => user.email === currentUser.email
      );

      if (userIndex !== -1) {
        const updatedUser = {
          ...users[userIndex],
          favorites: newFavorites,
        };

        setCurrentUser(updatedUser);

        const newUsersArray = [
          ...users.slice(0, userIndex),
          updatedUser,
          ...users.slice(userIndex + 1),
        ];

        localStorage.setItem("users", JSON.stringify(newUsersArray));
      } else {
        console.error("Could not find user in localStorage");
      }
    } catch (error) {
      console.error("Failed to update user favorites", error);
    }
  };

  const handleOpenModal = (hotel) => setModalHotel(hotel);
  const handleCloseModal = () => setModalHotel(null);

  return (
    < div id="brand-page-wrapper">
      <Header headerData={data.header} />
      <main>
        <BrandHeader brandName={brandName} />

        <SearchForm onSearch={handleSearch} />

        <HotelListings
          brandName={brandName}
          hotels={filteredHotels}
          favorites={favorites}
          onOpenModal={handleOpenModal}
          onToggleFavorite={handleToggleFavorite}
        />
      </main>
      <Footer footerData={data.footer} />

      <HotelModal hotel={modalHotel} onClose={handleCloseModal} />
      <SaveAlert alert={alert} />
    </div>
  );
}

export default HotelBrandPage;
