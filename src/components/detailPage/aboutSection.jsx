const AboutSection = ({ data }) => {
  if (!data || !data.description) {
    return (
      <div className="dp-card dp-review-card">
        <h2>Guest Reviews</h2>
        <p>Loading reviews...</p>
      </div>
    );
  }
  const description = data.description;
  const locationdetails = data.locationDetails;
  return (
    <section className="dp-about-section">
      <div className="dp-body dp-card">
        <h1 className="dp-section-title">About The Property</h1>
        <p id="about-property-text">{description}</p>
        <p id="about-property-text">
          <b>{locationdetails}</b>
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
