const PersonalInfoForm = ({ user, isEditing, onInputChange,activeTab }) => {
  return (
    <section>
      <div className="body-container">
        <div id="personal-info" className="tab-content"
        style={{ display: activeTab === "personal-info" ? "block" : "none" }}>
          <div className="form-header">
            <i className="fa-regular fa-user"></i>
            <span>Personal Information</span>
          </div>
          <form className="form-grid">
            <div className="form-group">
              <label htmlFor="first-name">First Name</label>
              <input
                type="text"
                id="first-name"
                name="firstName"
                value={user.firstName}
                onChange={onInputChange}
                disabled={!isEditing}
              />
            </div>
            <div className="form-group">
              <label htmlFor="last-name">Last Name</label>
              <input
                type="text"
                id="last-name"
                value={user.lastName}
                onChange={onInputChange}
                name="lastName"
                disabled={!isEditing}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={user.email}
                disabled
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={user.phone}
                onChange={onInputChange}
                disabled={!isEditing}
              />
            </div>
            <div className="form-group">
              <label htmlFor="dob">Date of Birth</label>
              <input
                type="date"
                id="dob"
                name="dateOfBirth"
                value={user.dateOfBirth ? user.dateOfBirth.substring(0, 10) : ""}
                disabled={!isEditing}
                onChange={onInputChange}
              />
            </div>
            <div className="form-group">
              <label htmlFor="country">Country</label>
              <select
                id="country"
                name="country"
                disabled={!isEditing}
                onChange={onInputChange}
                value={user.country || "India"}
              >
                {" "}
                <option>United States</option>
                <option>Australia</option>
                <option>India</option>
                <option>United Kingdom</option>
              </select>
            </div>
            <div className="form-group full-width">
              <label htmlFor="address">Address</label>
              <textarea
                id="address"
                name="address"
                disabled={!isEditing}
                onChange={onInputChange}
              >
                {user.address || "EveryHWere"}
              </textarea>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default PersonalInfoForm;
