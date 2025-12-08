import "./wishlist.css";
import SavedList from "./savedList/savedList";
import EmptyMessage from "./Alerts/emptyMessage";
import AlertModal from "./Alerts/alert";
import SavedItem from "./SavedItems/saveItems";
import Header from "../Header/header";
import Footer from "../Footer/footer";
import { useState, useEffect } from "react";
import { getCurrentUser } from "../../api/profileapi";
import { getMyWishlist ,removeFromWishlist} from "../../api/Wishlist";
import { getHotelById } from "../../api/hotels";

const Wishlist = ({ data }) => {
  const [savedHotels, setSavedHotels] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: "" });

  const showAlert = (message) => {
    setAlert({ show: true, message });
    setTimeout(() => {
      setAlert({ show: false, message: "" });
    }, 2000);
  };

 useEffect(() => {
  const loadWishlist = async () => {
    try {
      const user = await getCurrentUser();
      if (!user) {
        setError("User not logged in.");
        setIsLoading(false);
        return;
      }

      const res = await getMyWishlist();
      const hotelIds=res.data || [];

      console.log("hotelIds------------------------",hotelIds);

      const hotelData=await hotelIds.map(async(id)=>{
        return await getHotelById(id);
      })
      console.log("hotelData-----------------------",hotelData);

      const hotelResponse= await Promise.all(hotelData);
      console.log("HotelResponse-----------------------",hotelResponse);
      

      setSavedHotels(hotelResponse);

    } catch (err) {
      console.error("Error fetching wishlist:", err);
      setError("Failed to load wishlist.");
    } finally {
      setIsLoading(false);
    }
  };

  loadWishlist();
}, []);


  const handleRemoveFavorite = async (hotelId) => {
  try {
    await removeFromWishlist(hotelId);

    setSavedHotels((prev) =>
      prev.filter((h) => h.id !== hotelId)
    );

    showAlert("Removed from Wishlist");
  } catch (err) {
    console.error("Error removing item:", err);
    showAlert("Error removing hotel");
  }
};


  const renderContent = () => {
    if (isLoading) {
      return (
        <div style={{ textAlign: "center", padding: "2rem" }}>Loading...</div>
      );
    }

    if (error) {
      return (
        <div style={{ textAlign: "center", padding: "2rem", color: "red" }}>
          {error}
        </div>
      );
    }

    if (savedHotels.length === 0) {
      return <EmptyMessage />;
    }

    return <SavedList hotels={savedHotels} onRemove={handleRemoveFavorite} />;
  };

  return (
    <>
      <Header headerData={data?.header} />
      <AlertModal message={alert.message} show={alert.show} />
      <main>
        <h1 id="Wishlist-heading">My Wishlist</h1>
        {renderContent()}
      </main>
      <Footer footerData={data?.footer} />
    </>
  );
};

export default Wishlist;
