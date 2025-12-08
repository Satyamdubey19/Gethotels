
const VehicleCard = ({ vehicle, onBookClick }) => {
  return (
    <div className="vehicle-card">
      <img src={vehicle.imageUrl} alt={vehicle.name} />
      <div className="vehicle-card-content">
        <h3>{vehicle.name}</h3>
        <div className="card-details">
          <div>
            <i className="fa-solid fa-user-group"></i> {vehicle.seating} Seats
          </div>
          <div>
            <i className="fa-solid fa-gas-pump"></i> {vehicle.fuel}
          </div>
          <div>
            <i className="fa-solid fa-gears"></i> {vehicle.transmission}
          </div>
          <div>
            <i className="fa-solid fa-gauge"></i> {vehicle.mileage}
          </div>
        </div>
        <div className="Vehicle-card-footer">
          <div className="Vehicle-price">
            <span className="Vehicle-amount">₹{vehicle.price}</span>
            <span className="period">/day</span>
          </div>
          <button className="btn" onClick={() => onBookClick(vehicle)}>
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default VehicleCard;
