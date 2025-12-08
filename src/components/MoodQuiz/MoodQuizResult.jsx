const MoodQuizResult = ({ hotels }) => {
  const isHidden = !hotels || hotels.length === 0;

  return (
    <section>
      <div className="body-container">
        <section
          id="hotel-results-section"
          className={isHidden ? "hidden" : ""}
        >
          <div className="hotel-results-header">
            <h2>Your Personalized Recommendations</h2>
            <p id="hotel-results-subtitle">
              Based on your mood, we think you'll love these stays.
            </p>
          </div>
          <div id="hotel-recommendation-list">
            {hotels.map((hotel) => {
              return (
                <div key={hotel.id} className="hotel-recommendation-card">
                  <img src={hotel.imgUrl} alt={hotel.name} />
                  <div className="hotel-card-details">
                    <h3>{hotel.name}</h3>
                    <p className="hotel-card-reason">{hotel.reason}</p>
                    <p className="hotel-card-description">
                      {hotel.description}
                    </p>
                    <div className="hotel-card-actions">
                      <a href="#" className="hotel-card-book-button">
                        View Details & Book
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </section>
  );
};
export default MoodQuizResult;
