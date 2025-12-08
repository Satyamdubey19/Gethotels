import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./place.css";
import Header from "../Header/header";
import Footer from "../Footer/footer";
import SearchSection from "./searchSearch";
import ResultsSection from "./ResultSection";
import { SaveAlert, MapSoonAlert } from "./Alert";

const DestinationPage = ({ data }) => {
  const { name } = useParams();
  const navigate = useNavigate();

  const [allHotels, setAllHotels] = useState({});
  const [displayedHotels, setDisplayedHotels] = useState([]);
  const [currentCity, setCurrentCity] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const [saveAlert, setSaveAlert] = useState({
    show: false,
    message: "",
    type: "",
  });
  const [mapAlert, setMapAlert] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const response = await fetch("/locationHotel.json");
        const jsonData = await response.json();
        setAllHotels(jsonData);
      } catch (error) {
        console.error("Error loading JSON:", error);
      }
    }
    loadData();
  }, []);

  useEffect(() => {
    const searchTerm = name || localStorage.getItem("search_destination") || "";
    setCurrentCity(searchTerm);

    if (Object.keys(allHotels).length > 0) {
      const cityKey = Object.keys(allHotels).find(
        (c) => c.toLowerCase() === searchTerm.toLowerCase()
      );
      const results = cityKey ? allHotels[cityKey] : [];
      setDisplayedHotels(results);
      setIsLoading(false);
    }
  }, [name, allHotels]);

  const handleSearch = (searchTerm) => {
    localStorage.setItem("search_destination", searchTerm);
    navigate(`/destination/${searchTerm}`);
  };

  const handleSort = (sortValue) => {
    let sortedHotels = [...displayedHotels];
    switch (sortValue) {
      case "price-low":
        sortedHotels.sort((a, b) => a.currentPrice - b.currentPrice);
        break;
      case "price-high":
        sortedHotels.sort((a, b) => b.currentPrice - a.currentPrice);
        break;
      case "rating":
        sortedHotels.sort((a, b) => b.reviewRating - a.reviewRating);
        break;
      default:
        const cityKey = Object.keys(allHotels).find(
          (c) => c.toLowerCase() === currentCity.toLowerCase()
        );
        sortedHotels = cityKey ? allHotels[cityKey] : [];
    }
    setDisplayedHotels(sortedHotels);
  };

  const showSaveAlert = (message, type) => {
    setSaveAlert({ show: true, message, type });
    setTimeout(() => {
      setSaveAlert({ show: false, message: "", type: "" });
    }, 2500);
  };

  const showMapAlert = () => {
    setMapAlert(true);
    setTimeout(() => {
      setMapAlert(false);
    }, 2000);
  };

  if (!data) {
    return <div>Loading Page...</div>;
  }

  return (
    <>
      <Header headerData={data.header} />
      <div id="destination-page-wrapper">
        <main>
          <section>
            <div className="body-container">
              <div className="page-header">
                <h1 className="page-title">Your Destination</h1>
                <p className="page-subtitle">Check Your Perfect Stay</p>
              </div>
            </div>
          </section>

          <section>
            <div className="body-container">
              <SearchSection
                initialSearchTerm={currentCity}
                onSearch={handleSearch}
              />
            </div>
          </section>

          <section>
            <div className="body-container">
              {isLoading ? (
                <div>Loading hotels...</div>
              ) : (
                <ResultsSection
                  hotels={displayedHotels}
                  cityName={currentCity}
                  onSortChange={handleSort}
                  showSaveAlert={showSaveAlert}
                  showMapAlert={showMapAlert}
                />
              )}
            </div>
          </section>

          <SaveAlert
            show={saveAlert.show}
            message={saveAlert.message}
            type={saveAlert.type}
          />
          <MapSoonAlert show={mapAlert} />
        </main>
      </div>
      <Footer footerData={data.footer} />
    </>
  );
};

export default DestinationPage;
