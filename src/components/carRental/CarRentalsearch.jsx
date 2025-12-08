import SearchForm from "../SearchSection/SearchForm";

const CarRentalSearch = ({ onSearch }) => {
  return (
    <SearchForm
      initialValues={{
        destination: "",
        checkin: "",
        checkout: "",
      }}
      onSearch={({ destination, checkin, checkout }) => {
        onSearch({
          location: destination,
          startDate: checkin,
          endDate: checkout,
        });
      }}
      className="search-section"
      inputClass="form-input"
      checkinClass="form-input"
      checkoutClass="form-input"
      buttonClass="search-btn"
    />
  );
};

export default CarRentalSearch;
