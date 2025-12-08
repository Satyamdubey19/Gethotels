const Settings = ({activeTab}) => {
  return (
    <section>
    <div className="body-container">
      <div id="settings" className="tab-content" style={{ display: activeTab === "settings" ? "block" : "none" }}>
        <div className="form-header">
          <i className="fa-solid fa-gear"></i>
          <span>Settings</span>
        </div>

        <div>
          <div className="setting-item">
            <div className="setting-info">
              <h3>Change Password</h3>
              <p>Last changed on Jan 12, 2023</p>
            </div>
            <button className="action-button">Change</button>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h3>Email Notifications</h3>
              <p>Receive updates about your bookings and special offers.</p>
            </div>
            <label className="switch">
              <input type="checkbox" defaultChecked />
              <span className="slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <h3>Two-Factor Authentication</h3>
              <p>Add an extra layer of security to your account.</p>
            </div>
            <button className="action-button">Enable</button>
          </div>
        </div>
      </div>
    </div>
    </section>
  );
};
export default Settings;
