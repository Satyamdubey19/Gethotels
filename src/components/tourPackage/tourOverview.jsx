const TourOverview = ({ details }) => {
  return (
    <div className="content-card">
      <h2>Tour Overview</h2>
      <p id="package-overview">{details.overview}</p>
    </div>
  );
};

export default TourOverview;
