import React, { useState, useEffect } from "react";
import Header from "../Header/header"; 
import Footer from "../Footer/footer"; 
import Hero from "./Hero";
import SearchSection from "./SearchSection";
import FilterBar from "./FilterBar";
import ActivityGrid from "./ActivityGrid";
import ActivityModal from "./ActivityModal";
import './Activity.css'

const allCategories = [
  "All Activities",
  "Adventure",
  "Cultural",
  "Relaxation",
  "Culinary",
];

const ActivityPage=({data})=> {
  const [allActivitiesData, setAllActivitiesData] = useState([]); 
  const [currentCityActivities, setCurrentCityActivities] = useState([]); 
  const [displayedActivities, setDisplayedActivities] = useState([]); 
  const [selectedCategory, setSelectedCategory] = useState("All Activities");
  
  const [selectedDate, setSelectedDate] = useState(""); 
  const [locationError, setLocationError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState(null);

  useEffect(() => {
    fetch("/activitiesData.json") 
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => {
        setAllActivitiesData(data.cities || []); //
      })
      .catch((err) => console.error("Error loading activities data:", err));
  }, []);

  const handleSearch = (location, date) => {
    setLocationError("");
    setSelectedDate(date); 
    if (!location) {
      setLocationError("Please enter a location.");
      setTimeout(() => setLocationError(""), 3000); 
      return;
    }

    const cityData = allActivitiesData.find(
      (c) => c.city.toLowerCase() === location.toLowerCase()
    );

    const activities = cityData ? cityData.activities : [];
    setCurrentCityActivities(activities); 
    setDisplayedActivities(activities); 
    setSelectedCategory("All Activities"); 
  };

  const handleFilterChange = (category) => {
    setSelectedCategory(category);
    
    if (category === "All Activities") {
      setDisplayedActivities(currentCityActivities);
    } else {
      const filtered = currentCityActivities.filter(
        (activity) => activity.category === category
      );
      setDisplayedActivities(filtered);
    }
  };

  const handleViewDetails = (activity) => {
    setSelectedActivity(activity);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedActivity(null); 
  };

  return (
    <>
      <Header headerData={data.header}/> 
      <main>
        <Hero />
        
        <SearchSection 
          onSearch={handleSearch} 
          locationError={locationError} 
        />
        
        <FilterBar
          categories={allCategories}
          selectedCategory={selectedCategory}
          onFilterChange={handleFilterChange}
        />
        
        <ActivityGrid
          activities={displayedActivities}
          onViewDetails={handleViewDetails}
        />
        
        <ActivityModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          activity={selectedActivity}
          selectedDate={selectedDate}
        />
      </main>
      <Footer footerData={data.footer} />
    </>
  );
}

export default ActivityPage;