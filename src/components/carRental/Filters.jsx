import React, { useState, useEffect } from "react";

const Filters = ({ vehicles, onFilterChange }) => {
  const [brands, setBrands] = useState([]);
  const [transmissions, setTransmissions] = useState([]);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [selectedFilters, setSelectedFilters] = useState({
    price: 10000,
    brands: [],
    transmissions: [],
  });

  useEffect(() => {
    const allBrands = [...new Set(vehicles.map((v) => v.brand))];
    const allTransmissions = [...new Set(vehicles.map((v) => v.transmission))];
    const allPrices = vehicles.map((v) => v.price);
    const max = Math.max(...allPrices, 10000);

    setBrands(allBrands);
    setTransmissions(allTransmissions);
    setMaxPrice(max);
    setSelectedFilters((prev) => ({ ...prev, price: max }));
  }, [vehicles]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    let newFilters = { ...selectedFilters };

    if (type === "checkbox") {
      const list = newFilters[name] || [];
      if (checked) {
        newFilters[name] = [...list, value];
      } else {
        newFilters[name] = list.filter((item) => item !== value);
      }
    } else {
      newFilters[name] = value;
    }

    setSelectedFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleFilterToggle = (e) => {
    const aside = e.currentTarget.closest("#filters-aside");
    aside.classList.toggle("open");
  };

  return (
    <aside id="filters-aside" className="filters">
      <button
        id="filter-toggle-btn"
        className="hidden"
        onClick={handleFilterToggle}
      >
        <h3>Filters</h3>
        <span>
          <i className="fa-solid fa-chevron-down"></i>
        </span>
      </button>
      <div id="filter-box">
        <div className="options-container">
          <h4>Max Price</h4>
          <input
            type="range"
            name="price"
            min="0"
            max={maxPrice}
            value={selectedFilters.price}
            onChange={handleChange}
          />
          <span id="price-value">Up to ₹{selectedFilters.price}/day</span>
        </div>

        <div className="options-container">
          <h4>Brand</h4>
          <div className="options">
            {brands.map((brand) => (
              <label key={brand}>
                <input
                  type="checkbox"
                  name="brands"
                  value={brand}
                  onChange={handleChange}
                />
                {brand}
              </label>
            ))}
          </div>
        </div>

        <div className="options-container">
          <h4>Transmission</h4>
          <div className="options">
            {transmissions.map((transmission) => (
              <label key={transmission}>
                <input
                  type="checkbox"
                  name="transmissions"
                  value={transmission}
                  onChange={handleChange}
                />
                {transmission}
              </label>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Filters;
