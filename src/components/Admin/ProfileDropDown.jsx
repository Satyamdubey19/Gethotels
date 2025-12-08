import React, { useState } from "react";

const ProfileDropdown = ({ handleLogOut }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="user-profile">
      <div className="profile-dropdown">
        <div className="profile-icon-btn">
          <button>
            <img
              src="https://placehold.co/48x48/E5E7EB/4B5563?text=A"
              alt="Admin"
            />
          </button>
        </div>
        <div className="dropdown-menu">
          <a
            href="#"
            className="dropdown-item logout"
            id="logout-btn"
            onClick={(e) => {
              e.preventDefault();
              handleLogOut();
            }}
          >
            <i className="fa-solid fa-right-from-bracket"></i>
            <span>Log Out</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProfileDropdown;
