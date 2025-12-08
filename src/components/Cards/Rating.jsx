
const RatingStars = ({ count = 0, className = "", starClass = "fas fa-star" }) => {
  const n = Math.max(0, Math.floor(count || 0));
  if (n === 0) return null;
  return (
    <div className={`rating-display ${className}`.trim()}>
      {[...Array(n)].map((_, i) => (
        <i key={i} className={starClass}></i>
      ))}
    </div>
  );
};

export default RatingStars;
