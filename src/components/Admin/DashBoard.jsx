import React, { useState } from "react";
import StatCard from "./StatCard";
import { useAdminData } from ".././Context/AdminDataContext";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("hotel");
  const allData = useAdminData(); 

  const getStats = (key) => {
    const bookings = allData[key] || [];
    const total = bookings.length;
    const confirmed = bookings.filter(
      (b) => b.status !== "Deleted" && b.bookingStatus !== "cancelled"
    ).length;
    const deleted = total - confirmed;
    return { total, confirmed, deleted };
  };

  const stats = getStats(activeTab);

  const tabs = [
    { key: "hotel", icon: "fi fi-rs-hotel", label: "Hotels" },
    { key: "flights", icon: "fi fi-tr-plane-alt", label: "Flights" },
    { key: "car", icon: "fi fi-ts-car-alt", label: "Car Rental" },
    { key: "activity", icon: "fi fi-ts-person-climbing", label: "Activity" },
    { key: "worldTour", icon: "fa-solid fa-globe", label: "World Tour" },
  ];

  return (
    <section id="dashboard-content" className="tab-content active">
      <h1 className="content-header">Dashboard</h1>
      <div className="dashboard-stats">
        <StatCard
          title="Total Bookings"
          value={stats.total}
          icon="fa-solid fa-book-bookmark"
          type="total"
        />
        <StatCard
          title="Confirmed"
          value={stats.confirmed}
          icon="fa-solid fa-check-circle"
          type="confirmed"
        />
        <StatCard
          title="Cancelled"
          value={stats.deleted}
          icon="fa-solid fa-trash-can"
          type="cancelled"
        />
      </div>
      <div className="facilities" id="facilfitiesId">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`facilities-option ${
              activeTab === tab.key ? "active" : ""
            }`}
            onClick={() => setActiveTab(tab.key)}
          >
            <i className={tab.icon}></i> {tab.label}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Dashboard;