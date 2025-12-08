import React, { useState } from "react";

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    // In a full app, you'd call a prop here:
    // onSearch(e.target.value);
  };

  return (
    <div className="search-container">
      <i className="fa-solid fa-search"></i>
      <input
        type="text"
        placeholder="Search bookings..."
        className="search-input"
        id="search-input"
        value={searchTerm}
        onChange={handleSearchChange}
      />
    </div>
  );
};

export default SearchBar;
