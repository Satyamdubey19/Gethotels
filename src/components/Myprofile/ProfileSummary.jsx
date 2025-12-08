import { useRef } from "react";

const ProfileSummary = ({
  user,
  isEditing,
  onEditToggle,
  onSave,
  onImageChange,
}) => {
  const fileInputRef = useRef(null);

  const handleChangePicClick = () => {
    fileInputRef.current.click();
  };

  return (
    <section>
      <div className="body-container">
        <div className="profile-summary">
          <div className="profile-picture">
            <div className="initials">
              <img
                src={user.profilePic || user.profilePicUrl || "fallback.jpg"}
                alt="profile"
              />
            </div>

            <button
              id="change-pic-button"
              className="camera-icon"
              onClick={handleChangePicClick}
            >
              <i className="fa-solid fa-camera"></i>
            </button>

            <input
              type="file"
              id="file-input"
              style={{ display: "none" }}
              ref={fileInputRef}
              onChange={onImageChange}
              accept="image/png, image/jpeg, image/webp"
            />
          </div>

          <div className="profile-info">
            <div className="info-header">
              <span className="name" id="profile-summary-name">
                {user.firstName} {user.lastName}
              </span>

              <button
                className="edit-button"
                id="edit-profile-btn"
                onClick={onEditToggle}
                style={{ display: isEditing ? "none" : "flex" }}
              >
                <i className="fa-solid fa-pencil"></i> Edit Profile
              </button>
              <button
                className="edit-button"
                id="save-changes-btn"
                onClick={onSave}
                style={{ display: isEditing ? "flex" : "none" }}
              >
                <i className="fa-solid fa-save"></i> Save Changes
              </button>
            </div>

            <div className="membership-tags">
              <span className="tag gold">{user.member || "Gold Member"}</span>
              <span className="tag" id="total-booking">
                {user.booking || "24 Bookings"}
              </span>
              <span className="tag">Member since 2019</span>
            </div>

            <div className="loyalty-details">
              <span>Loyalty Program Member • 24 stays completed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfileSummary;
