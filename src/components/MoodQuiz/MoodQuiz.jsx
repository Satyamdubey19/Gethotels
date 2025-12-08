import Header from "../Header/header";
import Footer from "../Footer/footer";
import "./MoodQuiz.css";
import MoodQuizHeader from "./MoodQuizHeader";
import MoodQuizResult from "./MoodQuizResult";
import { useEffect, useState } from "react";
import MoodQuizForm from "./MoodQuizForm";

const MoodQuiz = ({ data }) => {
  const [allData, setallData] = useState(null);
  const [error, setError] = useState(null);
  const [selectedValues, setSelectedValues] = useState({});
  const [recommendedHotels, setRecommendedHotels] = useState([]);

  useEffect(() => {
    fetch("/MoodQuiz.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Network response was not ok (${res.status})`);
        }
        return res.json();
      })
      .then((getData) => {
        setallData(getData);
        console.log(getData);
      })
      .catch((error) => {
        console.warn("Error fetching quiz data:", error);
        setError(
          "Could not load quiz data. Please check the file and try again."
        );
      });
  }, []);
  if (!data) {
    return <div>Loading.........</div>;
  }

  const handleRadioChange = (e) => {
    const { name, value, dataset } = e.target;

    const moods = dataset.moods ? dataset.moods.split(",") : [];

    setSelectedValues((prevSelectedValues) => ({
      ...prevSelectedValues,
      [name]: {
        value: value,
        moods: moods,
      },
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    setRecommendedHotels([]);

    const totalAnswers = Object.keys(selectedValues).length;
    if (totalAnswers < 6) {
      setError("Please Select all the answers to find your perfect stay");
      return;
    }

    
    if (!allData) { 
      setError("Hotels data is not ready. Please wait a moment or try later!");
      return;
    }

    const allSelectedMoods = Object.values(selectedValues).flatMap(
      (answer) => answer.moods
    );
    const moodCounts = allSelectedMoods.reduce((acc, mood) => {
      acc[mood] = (acc[mood] || 0) + 1;
      return acc;
    }, {});

   
    const scoredHotels = allData.map((hotel) => { 
      let score = 0;
      hotel.moods.forEach((hotelMood) => {
        const cleanHotelMood = hotelMood.trim().toLowerCase(); 
        if (moodCounts[cleanHotelMood]) {
          score += moodCounts[cleanHotelMood];
        }
      });
      return { ...hotel, score: score };
    });

    const topHotels = scoredHotels
      .filter((hotel) => hotel.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    setRecommendedHotels(topHotels);

    setTimeout(() => {
      document
        .getElementById("hotel-results-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };
  useEffect(() => {
    console.log(selectedValues);
  }, [selectedValues]);

  return (
    <>
      <Header headerData={data.header} />
      <div id="mood-quiz-page">
        <main>
          <MoodQuizHeader />
          <MoodQuizForm
            handleRadioChange={handleRadioChange}
            handleSubmit={handleSubmit}
            error={error}
          />
          <MoodQuizResult hotels={recommendedHotels} />
        </main>
      </div>
      <Footer footerData={data.footer} />
    </>
  );
};
export default MoodQuiz;
