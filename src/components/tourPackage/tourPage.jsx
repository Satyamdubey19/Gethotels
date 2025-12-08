import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../Header/header";
import Footer from "../Footer/footer";
import TourHeader from "./TourHeader";
import TourGallery from "./TourGallery";
import TourOverview from "./TourOverview";
import TourItinerary from "./TourItinerary";
import TourInclusions from "./TourInclusions";
import TourRecommendations from "./TourRecommendations";
import TourBookingForm from "./TourBookingForm";
import "./tour.css";

const TourPage = ({ data }) => {
  const { id } = useParams();
  const [tour, setTour] = useState(null);
  const [allTours, setAllTours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  if (!data) {
    return <div>Loading application data...</div>;
  }

  useEffect(() => {
    const fetchTourData = async () => {
      setLoading(true);
      try {
        const response = await fetch("/tour.json");
        if (!response.ok) throw new Error("Failed to load tour data");
        const data = await response.json();
        const packages = data.holidayPackages.packages;

        setAllTours(packages);
        const selectedTour = packages.find((p) => p.id === id);

        if (selectedTour) {
          setTour(selectedTour);
          document.title = selectedTour.details.meta.title;
        } else {
          setError("Package not found");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchTourData();
    }
  }, [id]);

  if (loading)
    return (
      <div className="body-container main-content">
        <h2>Loading Package...</h2>
      </div>
    );
  if (error)
    return (
      <div className="body-container main-content">
        <h2>Error: {error}</h2>
      </div>
    );
  if (!tour)
    return (
      <div className="body-container main-content">
        <h2>Package not found</h2>
      </div>
    );

  return (
    <div className="tour-page-wrapper">
      <Header headerData={data.header} />
      <main
        className="body-container main-content"
        style={{ marginTop: "8rem" }}
      >
        <TourHeader details={tour.details} />

        <div className="content-layout">
          <div className="details-column">
            <TourGallery details={tour.details} alt={tour.alt} />
            <TourOverview details={tour.details} />
            <TourItinerary itinerary={tour.details.itinerary} />
            <TourInclusions details={tour.details} />
            <TourRecommendations currentId={tour.id} allTours={allTours} />
          </div>

          <div className="booking-column">
            <TourBookingForm price={tour.details.price} tourName={tour.name} />
          </div>
        </div>
      </main>
      <Footer footerData={data.footer} />
    </div>
  );
};

export default TourPage;
