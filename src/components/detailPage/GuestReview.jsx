const GuestReview = ({ data }) => {
  if (!data || !data.reviews) {
    return (
      <div className="dp-card dp-review-card">
        <h2>Guest Reviews</h2>
        <p>Loading reviews...</p>
      </div>
    );
  }
  const reviews = data.reviews;
  return (
    <div className="dp-card dp-review-card">
      <h2 className="dp-section-title">Guest Reviews</h2>
      <div className="dp-review-list" id="review-list">
        {reviews.map((review, index) => (
          <div className="dp-review-item" key={index}>
            <div className="dp-review-header">
              <strong>{review.name}</strong>
              <span className="dp-review-rating">
                {"⭐".repeat(review.rating)}
                {"☆".repeat(5 - review.rating)}
              </span>
            </div>
            <p>"{review.text}"</p>
            <small className="dp-muted">
              {new Date(review.date).toLocaleString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
};
export default GuestReview;
