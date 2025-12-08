import Header from "../Header/header";
import Footer from "../Footer/footer";
import "./carRental.css";
import { useEffect, useState, useMemo } from "react";

import CarRentalModal from "./CarRentalModal";
import Filters from "./Filters";
import VehicleCard from "./VehicleCard";
import SearchForm from "../SearchSection/SearchForm";
import { getAllCars, getByLocation, getCarById } from "../../api/carRentalApi";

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

const CarRental = ({ data }) => {
  const [allVehicles, setAllVehicles] = useState([]);
  const [searchDates, setSearchDates] = useState({
    location: "",
    startDate: null,
    endDate: null,
  });
  const [activeTab, setActiveTab] = useState("car");
  const [filters, setFilters] = useState({
    price: Infinity,
    brands: [],
    transmissions: [],
  });
  const [sortOrder, setSortOrder] = useState("default");
  const [showResults, setShowResults] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchError, setSearchError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      if (!searchDates.location) return;
      try {
        const response = await getByLocation(searchDates.location);
        console.log(response);

        setAllVehicles(response);
        const max = Math.max(
          ...(Array.isArray(response) ? response.map((v) => v.price) : [10000]),
          10000
        );
        setFilters((prev) => ({ ...prev, price: max }));
      } catch (error) {
        console.error("Error occured while fetching data:", error);
      }
    }
    fetchData();
  }, [searchDates.location]);

  useEffect(() => {
    console.log("Modal state changed:", { isModalOpen, selectedVehicle });
  }, [isModalOpen, selectedVehicle]);

  console.log("allllll--------------vehicle-----", allVehicles);
  console.log(activeTab);
  const displayedVehicles = useMemo(() => {
    const search = (searchDates.location || "").toLowerCase().trim();

    return allVehicles
      .filter((vehicle) => {
        if ((vehicle.type || "").toLowerCase() !== activeTab.toLowerCase())
          return false;

        if (search) {
          const vloc = (vehicle.location || "").toLowerCase();
          if (!vloc.includes(search)) return false;
        }

        if (vehicle.price != null && vehicle.price > filters.price)
          return false;
        if (
          filters.brands.length > 0 &&
          !filters.brands.includes(vehicle.brand)
        )
          return false;
        if (
          filters.transmissions.length > 0 &&
          !filters.transmissions.includes(vehicle.transmission)
        )
          return false;

        return true;
      })
      .sort((a, b) => {
        if (sortOrder === "price-asc") return (a.price ?? 0) - (b.price ?? 0);
        if (sortOrder === "price-desc") return (b.price ?? 0) - (a.price ?? 0);
        return 0;
      });
  }, [allVehicles, activeTab, filters, sortOrder, searchDates.location]);

  console.log("displyyyyyyyyy--------------", displayedVehicles);
  const handleCarSearch = ({ location, startDate, endDate }) => {
    if (!location) {
      setSearchError("Please enter a location.");
      return;
    }
    if (!startDate || !endDate) {
      setSearchError("Please select a rental date range.");
      return;
    }
    setSearchError(null);

    const parseDate = (d) => {
      if (!d) return null;
      if (typeof d === "string") return new Date(d);
      if (d instanceof Date) return d;
      return new Date(d);
    };

    const s = parseDate(startDate);
    const e = parseDate(endDate);

    setSearchDates({
      location,
      startDate: s,
      endDate: e,
    });

    setShowResults(true);
    const rentalOptions = document.getElementById("rental-options");
    const filtersAside = document.getElementById("filters-aside");
    if (rentalOptions) rentalOptions.classList.remove("hidden");
    if (filtersAside) filtersAside.classList.remove("hidden");
  };

  const handleBookClick = (vehicle) => {
    console.log("handleBookClick called with vehicle:", vehicle);
    setSelectedVehicle(vehicle);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedVehicle(null);
  };

  return (
    <>
      <Header headerData={data?.header} />
      <main>
        <section className="hero-section">
          <div className="search-card">
            <div className="rental-tabs">
              <button
                id="car-tab"
                className={activeTab === "car" ? "active" : ""}
                onClick={() => setActiveTab("car")}
              >
                Car Rental
              </button>
              <button
                id="bike-tab"
                className={activeTab === "bike" ? "active" : ""}
                onClick={() => setActiveTab("bike")}
              >
                Bike Rental
              </button>
            </div>

            <CarRentalSearch onSearch={handleCarSearch} />

            {searchError && <p className="search-error">{searchError}</p>}
          </div>
        </section>

        <section
          id="rental-options"
          className={`results-section ${!showResults ? "hidden" : ""}`}
        >
          <div className="container">
            <div className="results-layout">
              <Filters
                vehicles={allVehicles.filter((v) => v.type === activeTab)}
                onFilterChange={setFilters}
              />
              <div className="results-content">
                <div className="results-header">
                  <h2 id="results-title">
                    Available {activeTab === "car" ? "Cars" : "Bikes"}{" "}
                    {searchDates.location ? `in ${searchDates.location}` : ""}
                  </h2>
                  <div className="sort-container">
                    <label htmlFor="sort-options">Sort by:</label>
                    <select
                      id="sort-options"
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value)}
                    >
                      <option value="default">Default</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                    </select>
                  </div>
                </div>

                <div id="results-grid">
                  {displayedVehicles.length > 0 ? (
                    displayedVehicles.map((vehicle) => (
                      <VehicleCard
                        key={vehicle._id}
                        vehicle={vehicle}
                        onBookClick={handleBookClick}
                      />
                    ))
                  ) : (
                    <div id="no-results" className="no-results">
                      No matching vehicles found.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer footerData={data?.footer} />

      {isModalOpen && (
        <div className="modal-backdrop" style={{ zIndex: 99999 }}>
          <div className="modal" style={{ zIndex: 999999 }}>
            <button className="modal-close" onClick={handleCloseModal}>
              &times;
            </button>
            <div className="modal-heading">
              <h2>TEST MODAL</h2>
            </div>
            <div style={{ padding: "1rem" }}>
              <h3>Selected Vehicle</h3>
              <pre style={{ maxHeight: 300, overflow: "auto" }}>
                {JSON.stringify(selectedVehicle, null, 2)}
              </pre>
              <button
                className="btn"
                onClick={() => alert("Booking flow test")}
              >
                Test Action
              </button>
            </div>
          </div>
        </div>
      )}

      {isModalOpen && selectedVehicle && (
        <CarRentalModal
          vehicle={selectedVehicle}
          searchDates={{
            startDate: searchDates.startDate?.toISOString().split("T")[0],
            endDate: searchDates.endDate?.toISOString().split("T")[0],
          }}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
};

export default CarRental;
