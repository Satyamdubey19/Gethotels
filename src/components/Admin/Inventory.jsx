import React, { useState, useEffect } from "react";
import { useAdminData } from "../Context/AdminDataContext";
import { useOutletContext } from "react-router-dom";
import { getAllHotels } from "../../api/hotels";
import { getAllPosts } from "../../api/addUserPost";
import { getAllCars } from "../../api/carRentalApi";

const createBlankTemplate = (type, parentKey) => {
  const id = `admin_${Date.now()}`;

  switch (type) {
    case "hotel":
      return {
        id,
        name: "",
        location: `${parentKey}, India`,
        currentPrice: 0,
        reviewRating: 0,
        brand: "",
        image: "https://placehold.co/600x400/E5E7EB/4B5563?text=New+Hotel",
      };

    case "flight": {
      const [from, to] = parentKey.split("-");
      return {
        id,
        airline: "",
        flightNumber: "",
        from: { code: from, city: "" },
        to: { code: to, city: "" },
        departureDate: "",
        pricing: { economy: 0 },
      };
    }

    case "car":
      return {
        id,
        name: "",
        brand: "",
        type: "car",
        price: 0,
        image: "https://placehold.co/600x400/E5E7EB/4B5563?text=New+Car",
      };

    case "activity":
      return {
        title: "",
        category: "",
        price: 0,
        image: "https://placehold.co/600x400/E5E7EB/4B5563?text=New+Activity",
      };

    default:
      return {};
  }
};

/* ------------------------------ main -------------------------------- */
const Inventory = () => {
  const [currentView, setCurrentView] = useState("hotel");

  const {
    adminHotels,
    setAdminHotels,
    adminFlights,
    adminCars,
    setAdminCars,
    adminActivities,
    adminUserPosts,
    setAdminUserPosts,
  } = useAdminData();

  const { handleOpenModal, handleOpenAlert } = useOutletContext();

  useEffect(() => {
    const loadCars = async () => {
      try {
        const data = await getAllCars();
        const fixedCars = data.map((c) => ({
          ...c,
          _id: c.id || c._id,
          id: c.id || c._id,
        }));
        setAdminCars(fixedCars);
      } catch (err) {
        console.error("Failed to load cars:", err);
      }
    };

    loadCars();
  }, [setAdminCars]);

  // ------------load Post-------------------------
  useEffect(() => {
    const loadPosts = async () => {
      try {
        const res = await getAllPosts();
        setAdminUserPosts(res.data);
      } catch (err) {
        console.error("Failed to load posts:", err);
      }
    };

    loadPosts();
  }, [setAdminUserPosts]);

  /* --------------------- Load Hotel data  -------------------- */
  useEffect(() => {
    const loadHotels = async () => {
      try {
        const hotels = await getAllHotels();
        setAdminHotels(hotels || []);
      } catch (err) {
        console.error("Failed to load hotels:", err);
      }
    };

    loadHotels();
  }, [setAdminHotels]);

  /* ---------------------------- Add new ------------------------------ */
  const handleAddNew = () => {
    if (currentView === "userpost") {
      const blankItem = {
        imageUrl: "",
        tripInfo: "",
        description: "",
        userEmail: "",
      };
      handleOpenModal(blankItem, null, "userpostInventory", true);
      return;
    }

    let parentKey = null;
    const modalType = `${currentView}Inventory`;

    if (currentView === "hotel") {
      parentKey = prompt("Enter the City name for this hotel (e.g., Mumbai):");
    } else if (currentView === "flight") {
      parentKey = prompt("Enter the Route for this flight (e.g., LKO-BOM):");
    } else if (currentView === "activity") {
      parentKey = prompt(
        "Enter the City name for this activity (e.g., Manali):"
      );
    }

    if (currentView !== "car" && !parentKey) return;

    if (parentKey) parentKey = parentKey.trim();

    const blankItem = createBlankTemplate(currentView, parentKey);

    handleOpenModal(blankItem, null, modalType, true);
  };

  //--------------------render table-------------------
  const renderTable = () => {
    switch (currentView) {
      case "hotel":
        return (
          <InventoryTable
            headers={["City", "Hotel Name", "Brand", "Price", "Actions"]}
            data={adminHotels || []}
            renderRow={(hotel, index) => (
              <tr key={hotel._id || hotel.id || index}>
                <td>
                  <strong>
                    {hotel.city ||
                      (hotel.location
                        ? hotel.location.split(",")[0]
                        : "Unknown")}
                  </strong>
                </td>
                <td>{hotel.name}</td>
                <td>{hotel.brand}</td>
                <td>₹{hotel.currentPrice}</td>
                <td className="action-links">
                  <span
                    className="edit-link"
                    onClick={() =>
                      handleOpenModal(hotel, index, "hotelInventory", true)
                    }
                  >
                    Edit
                  </span>
                  <span
                    className="delete-link"
                    onClick={() => handleOpenAlert(index, "hotelInventory")}
                  >
                    Delete
                  </span>
                </td>
              </tr>
            )}
          />
        );
      // --------------fligt------------
      case "flight":
        return (
          <InventoryTable
            headers={[
              "Route",
              "Airline",
              "Flight No.",
              "From",
              "To",
              "Price (Econ)",
              "Actions",
            ]}
            data={adminFlights || {}}
            renderRow={(route, flight, index) => (
              <tr key={flight.id || `${route}-${index}`}>
                <td>
                  <strong>{route}</strong>
                </td>
                <td>{flight.airline}</td>
                <td>{flight.flightNumber}</td>
                <td>
                  {flight.from?.city} ({flight.from?.code})
                </td>
                <td>
                  {flight.to?.city} ({flight.to?.code})
                </td>
                <td>₹{flight.pricing?.economy}</td>
                <td className="action-links">
                  <span
                    className="edit-link"
                    onClick={() =>
                      handleOpenModal(flight, index, "flightInventory", true)
                    }
                  >
                    Edit
                  </span>
                  <span
                    className="delete-link"
                    onClick={() => handleOpenAlert(index, "flightInventory")}
                  >
                    Delete
                  </span>
                </td>
              </tr>
            )}
          />
        );

      /* ------------------------------- CARS ------------------------------- */
      case "car":
        return (
          <InventoryTable
            headers={["Name", "Brand", "Type", "Price/Day", "Actions"]}
            data={adminCars || []}
            renderRow={(car, index) => (
              <tr key={car.id || index}>
                <td>{car.name}</td>
                <td>{car.brand}</td>
                <td>{car.type}</td>
                <td>₹{car.price}</td>
                <td className="action-links">
                  <span
                    className="edit-link"
                    onClick={() =>
                      handleOpenModal(car, index, "carInventory", true)
                    }
                  >
                    Edit
                  </span>
                  <span
                    className="delete-link"
                    onClick={() => handleOpenAlert(index, "carInventory")}
                  >
                    Delete
                  </span>
                </td>
              </tr>
            )}
          />
        );

      /* ----------------------------- ACTIVITIES ---------------------------- */
      case "activity":
        return (
          <InventoryTable
            headers={["City", "Title", "Category", "Price", "Actions"]}
            data={adminActivities || {}}
            renderRow={(city, activity, index) => (
              <tr key={activity.title || `${city}-${index}`}>
                <td>
                  <strong>{city}</strong>
                </td>
                <td>{activity.title}</td>
                <td>{activity.category}</td>
                <td>₹{activity.price}</td>
                <td className="action-links">
                  <span
                    className="edit-link"
                    onClick={() =>
                      handleOpenModal(
                        activity,
                        index,
                        "activityInventory",
                        true
                      )
                    }
                  >
                    Edit
                  </span>
                  <span
                    className="delete-link"
                    onClick={() => handleOpenAlert(index, "activityInventory")}
                  >
                    Delete
                  </span>
                </td>
              </tr>
            )}
          />
        );

      //-------------------userpost------------------------

      case "userpost":
        return (
          <InventoryTable
            headers={["Image", "Trip Info", "User Email", "Likes", "Actions"]}
            data={adminUserPosts || []}
            renderRow={(post, index) => (
              <tr key={post.id || index}>
                <td>
                  <img
                    src={post.imageUrl}
                    width="70"
                    style={{ borderRadius: "6px" }}
                  />
                </td>
                <td>{post.tripInfo}</td>
                <td>{post.userEmail}</td>
                <td>{post.likes}</td>

                <td className="action-links">
                  <span
                    className="edit-link"
                    onClick={() =>
                      handleOpenModal(post, index, "userpostInventory", true)
                    }
                  >
                    Edit
                  </span>

                  <span
                    className="delete-link"
                    onClick={() => handleOpenAlert(index, "userpostInventory")}
                  >
                    Delete
                  </span>
                </td>
              </tr>
            )}
          />
        );

      default:
        return null;
    }
  };

  /* ------------------------------- RENDER ------------------------------- */
  return (
    <section id="inventory-content" className="tab-content active">
      <div className="heading-container">
        <h1 className="content-header">Inventory Management</h1>
        <button
          className="modal-actions-btn"
          style={{ padding: "12px 16px" }}
          onClick={handleAddNew}
        >
          Add New {currentView.charAt(0).toUpperCase() + currentView.slice(1)}
        </button>
      </div>

      <div
        className="facilities"
        style={{ justifyContent: "flex-start", marginTop: "1rem" }}
      >
        <button
          className={`facilities-option ${
            currentView === "hotel" ? "active" : ""
          }`}
          onClick={() => setCurrentView("hotel")}
        >
          <i className="fi fi-rs-hotel"></i> Hotels
        </button>
        <button
          className={`facilities-option ${
            currentView === "flight" ? "active" : ""
          }`}
          onClick={() => setCurrentView("flight")}
        >
          <i className="fi fi-tr-plane-alt"></i> Flights
        </button>
        <button
          className={`facilities-option ${
            currentView === "car" ? "active" : ""
          }`}
          onClick={() => setCurrentView("car")}
        >
          <i className="fi fi-ts-car-alt"></i> Cars
        </button>
        <button
          className={`facilities-option ${
            currentView === "activity" ? "active" : ""
          }`}
          onClick={() => setCurrentView("activity")}
        >
          <i className="fi fi-ts-person-climbing"></i> Activities
        </button>
        <button
          className={`facilities-option ${
            currentView === "userpost" ? "active" : ""
          }`}
          onClick={() => setCurrentView("userpost")}
        >
          <i className="fi fi-rr-edit"></i> User Posts
        </button>
      </div>

      {renderTable()}
    </section>
  );
};

/* -------------------------- TABLE COMPONENT --------------------------- */
const InventoryTable = ({ headers, data, renderRow }) => {
  const isArray = Array.isArray(data);
  const keys = isArray ? [] : Object.keys(data || {});
  const totalItems = isArray
    ? (data || []).length
    : keys.reduce((acc, key) => acc + (data[key]?.length || 0), 0);

  return (
    <div className="content-table-container" style={{ marginTop: "1.5rem" }}>
      <div className="table-wrapper">
        <table className="content-table">
          <thead>
            <tr>
              {headers.map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {totalItems > 0 ? (
              isArray ? (
                data.map((item, index) => renderRow(item, index))
              ) : (
                keys.flatMap((key) =>
                  (data[key] || []).map((item, index) =>
                    renderRow(key, item, index)
                  )
                )
              )
            ) : (
              <tr>
                <td
                  colSpan={headers.length}
                  style={{ textAlign: "center", padding: "2rem" }}
                >
                  No items added yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Inventory;
