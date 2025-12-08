const ProfileTabs = ({ activeTab, onTabClick }) => {
  return (
    <section>
      <div className="body-container">
        <div className="tabs">
          <button
            className={`tab ${activeTab === "personal-info" ? "active" : ""}`}
            data-tab="personal-info"
            onClick={() => onTabClick("personal-info")}
          >
            Personal Info
          </button>
          <button
            className={`tab ${activeTab === "preferences" ? "active" : ""}`}
            data-tab="preferences"
            onClick={() => onTabClick("preferences")}
          >
            Preferences
          </button>
          <button
            className={`tab ${activeTab === "recent-stays" ? "active" : ""}`}
            data-tab="recent-stays"
            onClick={() => onTabClick("recent-stays")}
          >
            Recent Stays
          </button>
          <button
            className={`tab ${activeTab === "settings" ? "active" : ""}`}
            data-tab="settings"
            onClick={() => onTabClick("settings")}
          >
            Settings
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProfileTabs;
