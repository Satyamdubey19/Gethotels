import React, { useState } from "react";
import { useAdminData } from ".././Context/AdminDataContext";

const NotificationDropdown = ({ onQueryClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { contactQuery } = useAdminData(); 

  const unreadCount = contactQuery.length; 

  const toggleDropdown = () => setIsOpen(!isOpen);

  return (
    <div className="notification" id="notification-bell">
      <i className="fa-solid fa-bell" onClick={toggleDropdown}></i>
      {unreadCount > 0 && (
        <span className="notification-count show">{unreadCount}</span>
      )}

      <div
        className={`notification-dropdown-menu ${isOpen ? "show" : ""}`}
        id="notification-dropdown"
      >
        {unreadCount > 0 ? (
          <>
            <div className="notification-header">
              Contact Queries ({unreadCount})
            </div>
            {contactQuery.map((query, index) => (
              <div
                className="notification-item"
                key={index} // Use a better key if query has an ID
                onClick={() => {
                  onQueryClick(query); // Pass the query item up
                  setIsOpen(false); // Close dropdown on click
                }}
              >
                <p className="notification-item-sender">
                  {query.guestName || query.fullName || "No Name"}
                </p>
                <p className="notification-item-subject">
                  {query.subject && query.subject.length > 40
                    ? query.subject.slice(0, 40) + "..."
                    : query.subject || "No Subject"}
                </p>
              </div>
            ))}
          </>
        ) : (
          <div className="notification-empty">No new queries.</div>
        )}
      </div>
    </div>
  );
};

export default NotificationDropdown;