const RecentStays = ({ activeTab }) => {
  return (
    <section>
      <div className="body-container">
        <div
          id="recent-stays"
          className="tab-content"
          style={{ display: activeTab === "recent-stays" ? "block" : "none" }}
        >
          <div className="form-header">
            <i className="fa-solid fa-bed"></i>
            <span>Recent Stays</span>
          </div>

          <div id="recent-bookings" className="stays-list"></div>

          <div className="modal-recent-stays">
            <div className="profile-modal-content">
              <span className="close-button">&times;</span>
              <h2>Booking Details</h2>
              <div id="booking-details-content"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default RecentStays;
