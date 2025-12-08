import React, { useState } from "react";
import { Outlet, useNavigate, Navigate } from "react-router-dom";
import { addHotel } from "../../api/addHotelapi";
import { deleteHotel } from "../../api/hotels";
import { addFlight } from "../../api/flightapi";

import Sidebar from "./Sidebar";
import DetailsModal from "./DetailsModal";
import AlertModal from "./AlertModal";
import { useAdminData } from "../Context/AdminDataContext";
import Header from "./Header";
import "./Admin.css";
import { uploadCar, deleteCar, updateCar } from "../../api/carRentalApi";

import { createPost, getAllPosts } from "../../api/addUserPost";

const AdminLayout = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("adminToken");

  if (!token) {
    return <Navigate to="/admin-login" replace />;
  }
  const [modalOpen, setModalOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [modalItem, setModalItem] = useState(null);
  const [modalIndex, setModalIndex] = useState(null);
  const [modalType, setModalType] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [alertType, setAlertType] = useState(null);

  const {
    adminHotels,
    setAdminHotels,
    adminUserPosts,
    setAdminUserPosts,
    adminCars,
    setAdminCars,
  } = useAdminData();

  const { adminFlights, setAdminFlights } = useAdminData();

  /* --------------------------Log Out----------------------------- */

  const handleLogOut = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin-login");
  };
  /* ------------------------- open modal ------------------------- */
  const handleOpenModal = (item, index, type, editMode = false) => {
    setModalItem(item);
    setModalIndex(index);
    setModalType(type);
    setIsEditMode(editMode);
    setModalOpen(true);
  };

  /* ------------------------- CLOSE MODAL ------------------------- */
  const handleCloseModal = () => {
    setModalOpen(false);
    setModalItem(null);
    setModalIndex(null);
    setModalType(null);
    setIsEditMode(false);
  };

  /* ------------------------- OPEN ALERT ------------------------- */
  const handleOpenAlert = (index, type) => {
    setAlertOpen(true);
    setAlertType(type);
    setModalIndex(index);
  };

  /* ------------------------- CLOSE ALERT ------------------------- */
  const handleCloseAlert = () => {
    setAlertOpen(false);
    setAlertType(null);
    setModalIndex(null);
  };

  /* ------------------------- Delete item ------------------------- */

  const handleDeleteConfirmed = async () => {
    try {
      if (alertType === "hotelInventory") {
        const hotel = adminHotels[modalIndex];
        await deleteHotel(hotel.id);

        const updated = adminHotels.filter((_, i) => i !== modalIndex);
        setAdminHotels(updated);
      }
      if (alertType === "carInventory") {
        const id = adminCars[modalIndex]?._id || adminCars[modalIndex]?.id;

        await deleteCar(id);

        setAdminCars((prev) => prev.filter((_, i) => i !== modalIndex));
        handleCloseAlert();
        return;
      }

      handleCloseAlert();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const createItem = (type, created) => {
    if (type === "hotelInventory") {
      setAdminHotels((prev) => [created, ...prev]);
    }
  };
  /*-----------------------------HANDLE SAVE------------------------ */

  const handleSave = async (updatedItem) => {
    try {
      if (modalType === "hotelInventory" && modalIndex === null) {
        const payload = {
          name: updatedItem.name,
          location: updatedItem.location,
          city: updatedItem.location.split(",")[0]?.trim() || "",

          brand: updatedItem.brand,
          description: updatedItem.description,
          image: updatedItem.image,

          starRating: parseInt(updatedItem.starRating),
          reviewRating: parseFloat(updatedItem.reviewRating),

          currentPrice: parseFloat(updatedItem.currentPrice),
          originalPrice:
            parseFloat(updatedItem.originalPrice) ||
            parseFloat(updatedItem.currentPrice) + 1,

          galleryImages: updatedItem.galleryImages || [],

          facilities: {
            General: updatedItem.facilities || [],
          },

          availability: updatedItem.availability.map((room) => ({
            roomType: room.roomType,
            pricePerNight: parseFloat(room.pricePerNight),
            roomsAvailable: parseInt(room.roomsAvailable),
          })),

          rules: [],
          amenities: [],
          reviews: [],

          badge: "",
          propertyType: "Hotel",
          moreYouMightLike: [],
          locationDetails: "",
        };

        const created = await addHotel(payload);
        createItem("hotelInventory", created);
        handleCloseModal();
        return;
      }

      if (modalType === "hotelInventory" && modalIndex !== null) {
        const updatedList = [...adminHotels];
        updatedList[modalIndex] = updatedItem;
        setAdminHotels(updatedList);
        handleCloseModal();
        return;
      }

      if (modalType === "flightInventory" && modalIndex === null) {
        const created = await addFlight(updatedItem);
        setAdminFlights((prev) => [...prev, created.data]);
        handleCloseModal();
        return;
      }
      if (modalType === "carInventory" && modalIndex === null) {
        const form = new FormData();

        form.append("Name", updatedItem.name);
        form.append("Brand", updatedItem.brand);
        form.append("Type", updatedItem.type);
        form.append("Engine", updatedItem.engine);
        form.append("Transmission", updatedItem.transmission);
        form.append("Fuel", updatedItem.fuel);
        form.append("Seating", updatedItem.seating);
        form.append("Price", updatedItem.price);
        form.append("Boot", updatedItem.boot);

        form.append("Mileage", updatedItem.mileage);
        form.append("Description", updatedItem.description);
        form.append("Location", updatedItem.location);

        if (updatedItem.image instanceof File) {
          form.append("Image", updatedItem.image);
        }

        if (updatedItem.galleryImages?.length > 0) {
          updatedItem.galleryImages.forEach((file) =>
            form.append("GalleryImages", file)
          );
        }

        const createdCar = await uploadCar(form);
        setAdminCars((prev) => [...prev, createdCar]);
        handleCloseModal();
        return;
      }

      if (modalType === "carInventory" && modalIndex !== null) {
        const car = adminCars[modalIndex];
        const id = car._id || car.id;

        if (!id) {
          console.error("❌ Car ID missing:", car);
          alert("Car ID missing - cannot update");
          return;
        }

        const form = new FormData();

        form.append("Name", updatedItem.name || "");
        form.append("Brand", updatedItem.brand || "");
        form.append("Type", updatedItem.type || "car");
        form.append("Engine", updatedItem.engine || "");
        form.append("Transmission", updatedItem.transmission || "");
        form.append("Fuel", updatedItem.fuel || "");
        form.append("Seating", updatedItem.seating || 0);
        form.append("Price", updatedItem.price || 0);
        form.append("Boot", updatedItem.boot || "");
        form.append("Mileage", updatedItem.mileage || "");
        form.append("Description", updatedItem.description || "");
        form.append("Location", updatedItem.location || "");

        if (updatedItem.image instanceof File) {
          form.append("Image", updatedItem.image);
        }

        if (
          Array.isArray(updatedItem.galleryImages) &&
          updatedItem.galleryImages.length > 0
        ) {
          updatedItem.galleryImages.forEach((file) => {
            if (file instanceof File) {
              form.append("GalleryImages", file);
            }
          });
        }

        try {
          const updatedCar = await updateCar(id, form);
          console.log(updatedCar);
          setAdminCars((prev) =>
            prev.map((c) =>
              String(c._id || c.id) === String(id)
                ? { ...updatedCar, _id: c._id || c.id, id: c._id || c.id }
                : c
            )
          );
          console.log(adminCars);
          handleCloseModal();
          alert("Car updated successfully!");
        } catch (err) {
          console.error("Update car failed:", err);
          alert("Failed to update car: " + err.message);
        }
        return;
      }

      if (modalType === "userpostInventory") {
        if (modalIndex === null) {
          const created = await createPost(updatedItem);
          setAdminUserPosts((prev) => [created.data, ...prev]);
        } else {
          const updated = await updatePost(
            adminUserPosts[modalIndex].id,
            updatedItem
          );
          const list = [...adminUserPosts];
          list[modalIndex] = updated.data;
          setAdminUserPosts(list);
        }

        handleCloseModal();
        return;
      }
    } catch (ex) {
      console.error("Error saving hotel:", ex);
    }
  };

  return (
    <div className="admin-layout-container">
      <Header handleLogOut={handleLogOut} />
      <Sidebar />

      <div className="admin-content">
        <Outlet
          context={{
            handleOpenModal,
            handleOpenAlert,
          }}
        />
      </div>

      {modalOpen && (
        <DetailsModal
          isOpen={modalOpen}
          item={modalItem}
          index={modalIndex}
          type={modalType}
          isEditMode={isEditMode}
          onClose={handleCloseModal}
          onSave={handleSave}
        />
      )}

      {alertOpen && (
        <AlertModal
          isOpen={alertOpen}
          message="Are you sure you want to delete this?"
          onConfirm={handleDeleteConfirmed}
          onCancel={handleCloseAlert}
        />
      )}
    </div>
  );
};

export default AdminLayout;
