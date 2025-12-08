import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../Header/header";
import Footer from "../Footer/footer";
import styles from "./worldTour.module.css";

import TourHero from "./TourHero";
import TourGallery from "./TourGallery";
import IncludedStay from "./IncludedStay";
import Itinerary from "./Itinerary";
import DetailGrid from "./DetailGrid";
import FoodAndRestaurants from "./FoodAndRestaurants";
import HotelList from "./HotelList";
import BookingSidebar from "./BookingSidebar";
import BookingModal from "./BookingModal";
import AlertModal from "./AlertModal";

const TourPage = ({ data }) => {
  const { id: tourId } = useParams();
  const navigate = useNavigate();

  const [tour, setTour] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [alertInfo, setAlertInfo] = useState({
    show: false,
    title: "",
    message: "",
    type: "info",
  });

  useEffect(() => {
    fetch("/worldTour.json")
      .then((res) => res.json())
      .then((tourData) => {
        const foundTour = tourData.worldTours.find((t) => t.id === tourId);
        if (foundTour) {
          setTour(foundTour);
          document.title = `${foundTour.destination} - Gethotels`;
        } else {
          setError("Tour not found.");
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error occured:", err);
        setError("fail to load data details.");
        setIsLoading(false);
      });
  }, [tourId]);

  const handleBookingSuccess = (bookingDetails) => {
    setIsBookingModalOpen(false);
    setAlertInfo({
      show: true,
      title: "Booking Successful!",
      message: "Your details are saved",
      type: "success",
    });

    setTimeout(() => {
      navigate(`/worldTourPayemnt.html?id=${bookingDetails.bookingId}`);
    }, 3000);
  };

  const handleBookingError = () => {
    setIsBookingModalOpen(false);
    setAlertInfo({
      show: true,
      title: "Booking Failed",
      message: "Sorry for inconvience Please try later.",
      type: "error",
    });
  };

  const closeAlert = () => {
    setAlertInfo({ show: false, title: "", message: "", type: "info" });
  };

  if (isLoading) {
    return (
      <div className="body-container" style={{ padding: "2rem" }}>
        Loading tour details...
      </div>
    );
  }

  if (error) {
    return (
      <div className="body-container" style={{ padding: "2rem" }}>
        {error}
      </div>
    );
  }

  if (!tour) {
    return null;
  }

  return (
    <>
      <Header headerData={data.header} />
      <main className={`body-container ${styles.tourDetailMain}`}>
        <TourHero
          destination={tour.destination}
          duration={tour.details.duration}
          location={tour.location}
        />

        <div className={styles.tourLayout}>
          <div className={styles.tourContent}>
            <section className={styles.detailSection}>
              <h2>About This Tour</h2>
              <p className={styles.tourDescription}>{tour.fullDescription}</p>
              <TourGallery images={tour.galleryImages} />
            </section>

            <section className={styles.detailSection}>
              <h2>Your Stay</h2>
              <IncludedStay stay={tour.includedStay} />
            </section>

            <section className={styles.detailSection}>
              <h2>Daily Itinerary</h2>
              <Itinerary days={tour.itinerary} />
            </section>

            <section className={styles.detailSection}>
              <h2>Places to Visit</h2>
              <DetailGrid items={tour.placesToVisit} />
            </section>

            <section className={styles.detailSection}>
              <h2>Top Activities</h2>
              <DetailGrid items={tour.activities} />
            </section>

            <section className={styles.detailSection}>
              <h2>Local Cuisine & Restaurants</h2>
              <FoodAndRestaurants data={tour.foodAndRestaurants} />
            </section>

            <section className={styles.detailSection}>
              <h2>More Hotel Options</h2>
              <HotelList hotels={tour.recommendedHotels} />
            </section>
          </div>

          <aside className={styles.tourBookingSidebar}>
            <BookingSidebar
              price={tour.details.price}
              onBookNow={() => setIsBookingModalOpen(true)}
            />
          </aside>
        </div>
      </main>

      <Footer footerData={data.footer} />

      <BookingModal
        show={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        tour={tour}
        onSuccess={handleBookingSuccess}
        onError={handleBookingError}
      />

      <AlertModal
        show={alertInfo.show}
        title={alertInfo.title}
        message={alertInfo.message}
        type={alertInfo.type}
        onClose={closeAlert}
      />
    </>
  );
};

export default TourPage;
