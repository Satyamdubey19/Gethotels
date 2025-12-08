import React, { createContext, useContext, useState, useEffect } from "react";

const AdminDataContext = createContext();
export const useAdminData = () => useContext(AdminDataContext);

/* ---------------------------------- SAFE PARSER ---------------------------------- */
const safeParseArray = (value) => {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const AdminDataProvider = ({ children }) => {
  /* ---------------------------------- STATES ---------------------------------- */
  const [loading, setLoading] = useState(true);

  const [data, setData] = useState({
    hotel: [],
    flights: [],
    car: [],
    activity: [],
    worldTour: [],
    packageQuery: [],
    contactQuery: [],
  });

  const [adminHotels, setAdminHotels] = useState([]);
  const [adminFlights, setAdminFlights] = useState([]);
  const [adminCars, setAdminCars] = useState([]);
  const [adminActivities, setAdminActivities] = useState([]);
  const [adminUserPosts, setAdminUserPosts] = useState([]);

  useEffect(() => {
    try {
      setData({
        hotel: safeParseArray(localStorage.getItem("hotelBookings")),
        flights: safeParseArray(localStorage.getItem("flightBookings")),
        car: safeParseArray(localStorage.getItem("carRentalBooking")),
        activity: safeParseArray(localStorage.getItem("ActivityBooking")),
        worldTour: safeParseArray(localStorage.getItem("worldTourBookings")),
        packageQuery: safeParseArray(localStorage.getItem("Package")),
        contactQuery: safeParseArray(localStorage.getItem("query")),
      });

      setAdminHotels(safeParseArray(localStorage.getItem("adminAddedHotels")));
      setAdminFlights(
        safeParseArray(localStorage.getItem("adminAddedFlights"))
      );
      setAdminCars(safeParseArray(localStorage.getItem("adminAddedCars")));
      setAdminActivities(
        safeParseArray(localStorage.getItem("adminAddedActivities"))
      );
    } catch (err) {
      console.error("Failed to parse admin data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveToLocal = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  /* ---------------------------------- CREATE ITEM ---------------------------------- */
  const createItem = (type, newItem) => {
    switch (type) {
      case "hotelInventory": {
        const updated = [newItem, ...adminHotels];
        setAdminHotels(updated);
        saveToLocal("adminAddedHotels", updated);
        return;
      }

      case "flightInventory": {
        const updated = [newItem, ...adminFlights];
        setAdminFlights(updated);
        saveToLocal("adminAddedFlights", updated);
        return;
      }

      case "carInventory": {
        const updated = [newItem, ...adminCars];
        setAdminCars(updated);
        saveToLocal("adminAddedCars", updated);
        return;
      }

      case "activityInventory": {
        const updated = [newItem, ...adminActivities];
        setAdminActivities(updated);
        saveToLocal("adminAddedActivities", updated);
        return;
      }

      default:
        console.warn("Unknown createItem type:", type);
        return;
    }
  };

  /* ---------------------------------- UPDATE ITEM ---------------------------------- */
  const updateItem = (type, index, updatedItem) => {
    let list, setter, storage;

    switch (type) {
      case "hotelInventory":
        list = [...adminHotels];
        setter = setAdminHotels;
        storage = "adminAddedHotels";
        break;

      case "flightInventory":
        list = [...adminFlights];
        setter = setAdminFlights;
        storage = "adminAddedFlights";
        break;

      case "carInventory":
        list = [...adminCars];
        setter = setAdminCars;
        storage = "adminAddedCars";
        break;

      case "activityInventory":
        list = [...adminActivities];
        setter = setAdminActivities;
        storage = "adminAddedActivities";
        break;

      default:
        console.warn("Unknown updateItem type:", type);
        return;
    }

    if (!list[index]) return;

    list[index] = { ...list[index], ...updatedItem };
    setter(list);
    saveToLocal(storage, list);
  };

  /* ---------------------------------- DELETE ITEM ---------------------------------- */
  const deleteItem = (type, index) => {
    let list, setter, storage;

    switch (type) {
      case "hotelInventory":
        list = [...adminHotels];
        setter = setAdminHotels;
        storage = "adminAddedHotels";
        break;

      case "flightInventory":
        list = [...adminFlights];
        setter = setAdminFlights;
        storage = "adminAddedFlights";
        break;

      case "carInventory":
        list = [...adminCars];
        setter = setAdminCars;
        storage = "adminAddedCars";
        break;

      case "activityInventory":
        list = [...adminActivities];
        setter = setAdminActivities;
        storage = "adminAddedActivities";
        break;

      default:
        console.warn("Unknown deleteItem type:", type);
        return;
    }

    list.splice(index, 1);
    setter(list);
    saveToLocal(storage, list);
  };

  /* ---------------------------------- CONTEXT VALUE ---------------------------------- */
  const value = {
    loading,

    ...data,

    adminHotels,
    setAdminHotels,
    adminFlights,
    setAdminFlights,
    adminCars,
    setAdminCars,
    adminActivities,
    setAdminActivities,
    adminUserPosts,
    setAdminUserPosts,

    createItem,
    updateItem,
    deleteItem,
  };

  return (
    <AdminDataContext.Provider value={value}>
      {!loading && children}
    </AdminDataContext.Provider>
  );
};
