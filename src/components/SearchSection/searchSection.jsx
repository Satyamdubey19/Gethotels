import { useNavigate } from "react-router-dom";
import SearchForm from "./SearchForm";
import './SearchSection.css'

const SearchSection = ({onSearchChange}) => {
  const navigate = useNavigate();

  const handleSearch = ({ destination, checkin, checkout }) => {
    localStorage.setItem("searchDestination", destination);
    localStorage.setItem("searchCheckin", checkin);
    localStorage.setItem("searchCheckout", checkout);

    navigate("/hotels", {
      state: {
        destination,
        checkin,
        checkout,
      },
    });
  };

  const initial = {
    destination: localStorage.getItem("searchDestination") || "Mussoorie",
    checkin: localStorage.getItem("searchCheckin") || "",
    checkout: localStorage.getItem("searchCheckout") || "",
  };

  return (
    <SearchForm
      initialValues={initial}
      onSearch={handleSearch}
      className="search-section"
      inputClass="form-input"
      checkinClass="form-input"
      checkoutClass="form-input"
      buttonClass="search-btn"
      onSearchChange={onSearchChange}
    />
  );
};

export default SearchSection;
