const Preference = ({activeTab}) => {
  return (
    <div className="body-container">
      <div
        id="preferences"
        className="tab-content"
        style={{ display: activeTab === "preferences" ? "block" : "none" }}
      >
        <div className="form-header">
          <i className="fa-solid fa-sliders"></i>
          <span>Room Preferences</span>
        </div>

        <form className="form-grid">
          <div className="form-group">
            <label htmlFor="room-type">Preferred Room Type</label>
            <select id="room-type">
              <option>Suite</option>
              <option>Standard King</option>
              <option>Standard Queen</option>
              <option>Connecting Rooms</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="bed-type">Bed Type</label>
            <select id="bed-type">
              <option>King Bed</option>
              <option>Queen Bed</option>
              <option>Two Double Beds</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="floor-preference">Floor Preference</label>
            <select id="floor-preference">
              <option>High Floor (16+)</option>
              <option>Mid Floor (8-15)</option>
              <option>Low Floor (1-7)</option>
              <option>No Preference</option>
            </select>
          </div>

          <div className="form-group toggle-group">
            <label htmlFor="smoking-room">Smoking Room</label>
            <label className="switch">
              <input type="checkbox" id="smoking-room" />
              <span className="slider"></span>
            </label>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Preference;
