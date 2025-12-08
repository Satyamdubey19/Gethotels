import React from "react";
import ActivityCard from "./ActivityCard"; 

function ActivityGrid({ activities, onViewDetails }) {
  const hasActivities = activities && activities.length > 0;

  return (
    <>
      <section className="activities-section">
        <div id="activities-container" className="container">
          <div className="activities-grid">
            {hasActivities &&
              activities.map((activity, index) => (
                <ActivityCard
                  key={activity.title + index} 
                  activity={activity}
                  onViewDetails={onViewDetails}
                />
              ))}
          </div>
        </div>
      </section>

      {!hasActivities && (
        <div id="no-results" className="no-results" style={{ display: "block" }}>
          <h3>No activities found</h3>
          <p>Try adjusting your filter to find what you're looking for.</p>
        </div>
      )}
    </>
  );
}

export default ActivityGrid;