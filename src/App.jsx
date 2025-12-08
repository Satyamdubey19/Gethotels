import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import "./style.css";
import HomePage from "./components/HomePage/homePage.jsx";
import Hotels from "./components/Hotels/hotels.jsx";
import PostReview from "./components/PostOfUser/postReviews.jsx";
import DetailPage from "./components/detailPage/detailPage.jsx";
import BookHotel from "./components/BookingHotel/BookHotel.jsx";
import TourPage from "./components/tourPackage/tourPage.jsx";
import Blogs from "./components/Blogs/blogs.jsx";
import DestinationPage from "./components/Destination/destination.jsx";
import WorldTourPage from "./components/WorldTour/WorldTour.jsx";
import MoodQuiz from "./components/MoodQuiz/MoodQuiz.jsx";
import HotelBrandPage from "./components/Brands/HotelBrand.jsx";
import ProfilePage from "./components/Myprofile/Profile.jsx";
import Flights from "./components/Flights/flights.jsx";
import FlightBook from "./components/Flights/FlightBook/FlightBook.jsx";
import FlightPayment from "./components/Flights/FlightPayement/FlightPayment.jsx";
import CarRental from "./components/carRental/CarRental.jsx";
import ActivityPage from "./components/Activity/Activity.jsx";
import LogInPage from "./components/LoginPage/logInPage.jsx";
import SignUpPage from "./components/SignUp/signUpPage.jsx";
import Wishlist from "./components/Wishlist/wishlist.jsx";
import BlogsContainer from "./components/HomePage/Blogs/BlogsContainer.jsx";
import { AdminDataProvider } from "./components/Context/AdminDataContext.jsx";
import AdminLayout from "./components/Admin/AdminLayout.jsx";
import Dashboard from "./components/Admin/DashBoard.jsx";
import Bookings from "./components/Admin/Booking.jsx";
import Query from "./components/Admin/Query.jsx";
import Inventory from "./components/Admin/Inventory.jsx";

import AdminLogin from "./components/Admin/AdminSignIn.jsx";
import BookingForm from "./components/BookingForm/BookingForm.jsx";
import PaymentPage from "./components/PayementPage/PaymentPage.jsx";

function App() {
  const [data, setData] = useState(null);
  const [loadingData, setLoadingData] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/data.json");
        if (!res.ok) {
          console.warn(
            "Could not fetch /data.json — falling back to minimal defaults."
          );
          setData({
            header: {},
            slideshow: { slides: [] },
            hotels: {},
            flights: {},
            activities: { cities: [] },
            cars: [],
          });
          setLoadingData(false);
          return;
        }

        const jsonData = await res.json();
        console.log("Loaded data.json (for home):", jsonData);

        const safeData = {
          ...jsonData,
          cars: Array.isArray(jsonData?.cars) ? jsonData.cars : [],
          activities:
            jsonData?.activities && Array.isArray(jsonData.activities?.cities)
              ? jsonData.activities
              : { cities: [] },
          hotels: jsonData?.hotels ?? {},
          flights: jsonData?.flights ?? {},
        };

        setData(safeData);
      } catch (err) {
        console.error("Error loading data.json — using fallback:", err);
        setData({
          header: {},
          slideshow: { slides: [] },
          hotels: {},
          flights: {},
          activities: { cities: [] },
          cars: [],
        });
      } finally {
        setLoadingData(false);
      }
    }

    fetchData();
  }, []);

  if (loadingData) return <div>Loading app data…</div>;

  return (
    <AdminDataProvider>
      <Routes>
        <Route path="/" element={<HomePage data={data} />} />
        {/* <Routes>
  <Route path="/" element={<HomePage data={dtaa} />} />
  <Route path="/hotel/:id" element={<HotelDetailPage />} />
</Routes> */}
        <Route path="/hotels" element={<Hotels data={data} />} />
        <Route path="/postReviews" element={<PostReview data={data} />} />
        <Route path="/detail/:id" element={<DetailPage data={data} />} />
        <Route path="/payment" element={<BookHotel data={data} />} />
        <Route path="/tour/:id" element={<TourPage data={data} />} />
        <Route path="/blog" element={<BlogsContainer />} />

        <Route path="/blog-details" element={<Blogs data={data} />} />

        <Route
          path="/destination/:name"
          element={<DestinationPage data={data} />}
        />

        <Route path="/worldTour/:id" element={<WorldTourPage data={data} />} />
        <Route path="/moodQuiz" element={<MoodQuiz data={data} />} />
        <Route path="/SignIn" element={<LogInPage />} />
        <Route path="/Signup" element={<SignUpPage />} />
        <Route path="/saved" element={<Wishlist data={data} />} />
        <Route
          path="/brand/:brandName"
          element={<HotelBrandPage data={data} />}
        />
        <Route path="/flightsbook" element={<FlightBook />} />
        <Route path="/flightPayment" element={<FlightPayment />} />
        <Route path="/carRental" element={<CarRental data={data} />} />
        <Route path="/Activity" element={<ActivityPage data={data} />} />
        <Route path="/flights" element={<Flights data={data} />} />
        <Route path="/Profile" element={<ProfilePage data={data} />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/bookingForm" element={<BookingForm />} />
        <Route path="/paymentPage" element={<PaymentPage />} />

        <Route path="/admin/*" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="query" element={<Query />} />
        </Route>
      </Routes>
    </AdminDataProvider>
  );
}

export default App;
