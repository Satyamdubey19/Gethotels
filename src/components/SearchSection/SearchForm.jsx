import { useState, useEffect } from "react";
import DestinationInput from "./DestinationInput";
import DatePickerRange from "./DatePickerRange";
import SearchButton from "./SearchButton";

const SearchForm = ({
  initialValues = {},
  onSearch = () => {},
  onSearchChange = () => {},
  className = "search-section",
  inputClass = "",
  checkinClass = "",
  checkoutClass = "",
  buttonClass = "",
}) => {
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowStr = tomorrow.toISOString().split("T")[0];

  const [destination, setDestination] = useState(
    initialValues.destination || "Mussoorie"
  );
  const [checkin, setCheckin] = useState(initialValues.checkin || today);
  const [checkout, setCheckout] = useState(
    initialValues.checkout || tomorrowStr
  );

  useEffect(() => {
    if (initialValues.destination) setDestination(initialValues.destination);
    if (initialValues.checkin) setCheckin(initialValues.checkin);
    if (initialValues.checkout) setCheckout(initialValues.checkout);
  }, [
    initialValues.destination,
    initialValues.checkin,
    initialValues.checkout,
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!destination || !checkin || !checkout) return;
    onSearch({ destination: destination.trim(), checkin, checkout });
  };

  return (
    <div className={className} id="search-container">
      <form onSubmit={handleSubmit} method="get" className="search-form">
        <DestinationInput
          value={destination}
          onChange={(value) => {
            setDestination(value);
            onSearchChange({
              destination: value,
              checkin,
              checkout,
            });
          }}
          placeholder="Enter Destination"
          className={inputClass}
        />

        <DatePickerRange
          checkin={checkin}
          checkout={checkout}
          onCheckinChange={setCheckin}
          onCheckoutChange={setCheckout}
          checkinClass={checkinClass}
          checkoutClass={checkoutClass}
        />

        <SearchButton label="Search" className={buttonClass} />
      </form>
    </div>
  );
};

export default SearchForm;
