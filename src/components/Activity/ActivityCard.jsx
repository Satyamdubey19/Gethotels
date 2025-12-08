
const ActivityCard=({ activity, onViewDetails })=> {
  return (
    <div className="activity-card">
      <div className="activity-card-wrapper">
        <div className="card-image-container">
          <img src={activity.image} alt={activity.title} className="card-image" />
        </div>
        <div className="card-content">
          <h3 className="card-title">{activity.title}</h3>
          <p className="card-description">{activity.description}</p>
          <div className="card-footer">
            <p className="card-price">
              {activity.price} {activity.currency} <span>/ person</span>
            </p>
            <button
              className="btn-secondary view-btn"
              onClick={() => onViewDetails(activity)} //
            >
              View Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ActivityCard;