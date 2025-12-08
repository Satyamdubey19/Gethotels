import React, { useMemo } from "react";
import { Link } from "react-router-dom";

const TourRecommendations = ({ currentId, allTours }) => {
  const recommendations = useMemo(() => {
    const otherPackages = allTours.filter((p) => p.id !== currentId);
    const shuffled = [...otherPackages];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled.slice(0, 6);
  }, [currentId, allTours]);

  return (
    <div className="content-card recommend-card">
      <h2>You might also like</h2>
      <div className="recommendations-grid" id="recommendations-container">
        {recommendations.map((rec) => (
          <Link
            to={`/tour/${rec.id}`}
            className="recommendation-card"
            key={rec.id}
          >
            <img src={rec.imgSrc} alt={rec.alt} />
            <div className="recommendation-info">
              <h4>{rec.name}</h4>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TourRecommendations;
