const Facilities = ({ data }) => {
  if (!data || !data.facilities) {
    return (
      <section className="dp-facilities-section">
        <div className="dp-body dp-card">
          <h1 className="dp-section-title">Facilities by Hotel</h1>
          <p>Loading facilities...</p>
        </div>
      </section>
    );
  }

  const facilities = data.facilities;
  const facilityCategories = Object.keys(facilities);

  return (
    <section className="dp-facilities-section">
      <div className="dp-body dp-card">
        <h1 className="dp-section-title">Facilities by Hotel</h1>
        <div className="dp-facilities-grid" id="facilities-grid">
          {facilityCategories.map((category) => (
            <div className="dp-facility-column" key={category}>
              <h4>{category}</h4>
              <ul>
                {facilities[category].map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Facilities;
