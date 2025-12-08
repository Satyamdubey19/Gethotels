import Header from "../Header/header";
import Footer from "../Footer/footer";
import FlightsSearchForm from "./SearchForm";
import "./flights.css";
import FlightsResult from "./FlightsResult";
import { useEffect, useState } from "react";
import FlightModal from "./flightModal";
import { getAllFight } from "../../api/flightapi";

const Flights = ({ data }) => {
  const [flidata, setFliData] = useState(null);
  const [error, setError] = useState(null);
  const [filteredFlights, setFilteredFlights] = useState([]);
  const [searchPerformed, setSearchPerformed] = useState(false);

  const [currentSearch, setCurrentSearch] = useState(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState(null);

  function groupByRoute(flights) {
    const grouped = {};
    flights.forEach((flight) => {
      const routeKey = flight.route;
      if (!grouped[routeKey]) grouped[routeKey] = [];
      grouped[routeKey].push(flight);
    });
    console.log(grouped);
    return grouped;
  }

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        const res = await getAllFight();
        const flightsFromDB = res.data;

        const grouped = groupByRoute(flightsFromDB);

        setFliData(grouped);
      } catch (error) {
        console.error("Error fetching flight data:", error);
        setError(error);
      }
    };

    fetchFlights();
  }, []);

  const findRouteKey = (allFlights, fromInput, toInput) => {
    const from = fromInput.toLowerCase();
    const to = toInput.toLowerCase();
    for (const routeKey in allFlights) {
      if (allFlights.hasOwnProperty(routeKey)) {
        const flightsOnRoute = allFlights[routeKey];
        if (flightsOnRoute.length > 0) {
          const sampleFlight = flightsOnRoute[0];
          const fromCity = sampleFlight.from.city.toLowerCase();
          const fromCode = sampleFlight.from.code.toLowerCase();
          const toCity = sampleFlight.to.city.toLowerCase();
          const toCode = sampleFlight.to.code.toLowerCase();
          const fromMatch = fromCity === from || fromCode === from;
          const toMatch = toCity === to || toCode === to;
          if (fromMatch && toMatch) {
            return routeKey;
          }
        }
      }
    }
    return null;
  };

  const handleFlightSearch = (searchParams) => {
    let results = [];
    const routeKey = findRouteKey(flidata, searchParams.from, searchParams.to);

    if (flidata && routeKey && flidata[routeKey]) {
      results = flidata[routeKey];
    }

    setFilteredFlights(results);
    setSearchPerformed(true);
    setCurrentSearch(searchParams);
  };

  const handleSelectFlight = (flight) => {
    setSelectedFlight(flight);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedFlight(null);
  };

  if (!flidata) {
    return (
      <div id="flights">
        <Header headerData={data.header} />
        <main>
          <div>Loading.........</div>
        </main>
        <Footer footerData={data.footer} />
      </div>
    );
  }

  return (
    <div id="flights">
      <Header headerData={data.header} />
      <main>
        <div className="body-container">
          {" "}
          <FlightsSearchForm
            flightsData={flidata}
            onSearch={handleFlightSearch}
          />
          <FlightsResult
            flights={filteredFlights}
            searchPerformed={searchPerformed}
            onFlightSelect={handleSelectFlight}
          />
        </div>
      </main>
      <Footer footerData={data.footer} />

      {isModalOpen && selectedFlight && (
        <FlightModal
          flight={selectedFlight}
          onClose={handleCloseModal}
          searchParams={currentSearch}
        />
      )}
    </div>
  );
};

export default Flights;
