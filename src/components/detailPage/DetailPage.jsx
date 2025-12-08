import Header from "../Header/header";
import Footer from "../Footer/footer";
import "./DetailPage.css";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import HeroSection from "./heroSection";
import ImageGallery from "./ImageGallery";
import BookingReview from "./bookingReview";
import AboutSection from "./aboutSection";
import AvailabilitySection from "./AvailibiltySection";
import RulesSection from "./rulesSection";
import Facilities from "./Facilities";
import { getHotelById,getAllHotels } from "../../api/hotels";
import MightLike from "./MightLike";

const createStarRating = (rating) => {
  let stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <i
        key={i}
        className={`fa-${i <= rating ? "solid" : "regular"} fa-star`}
        style={{ color: "#ffc107" }}
      ></i>
    );
  }
  return stars;
};

const DetailPage = ({ data }) => {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [allHotels, setAllHotels] = useState(null);

  useEffect(() => {
    if (!id) return;

    async function loadHotel() {
      setLoading(true);
      setError(null);

      try {
        const hotelData = await getHotelById(id);
        setHotel(hotelData);
      } catch (err) {
        console.error(err);
        setError("Failed to load hotel details");
      } finally {
        setLoading(false);
      }
    }

    loadHotel();
  }, [id]);

  useEffect(() => {
  async function loadAll() {
    try {
      const all = await getAllHotels(); 
      setAllHotels(all);
    } catch (err) {
      console.error("Failed to load all hotels", err);
      setAllHotels(null);
    }
  }
  loadAll();
}, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <Header headerData={data.header} />
      <HeroSection data={hotel} />
      <ImageGallery data={hotel} />
      <BookingReview data={hotel} />
      <AboutSection data={hotel} />
      <AvailabilitySection data={hotel} />
      <RulesSection data={hotel} />
      <Facilities data={hotel} />
      <MightLike currentHotel={hotel} allHotels={allHotels} />
      <Footer footerData={data.footer} />
    </div>
  );
};

export default DetailPage;
