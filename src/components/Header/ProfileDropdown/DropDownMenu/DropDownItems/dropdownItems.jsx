import React from "react";
import { Link } from "react-router-dom";

const DropDownItems = ({ userProfile, onLogout, isLoggedIn }) => {
  const menuItems = userProfile?.dropdownMenu?.items || [];

  return (
    <>
      {menuItems.map((item, index) => {
        if (item.action === "login" && isLoggedIn) {
          return null;
        }

        if (item.action === "logout" && !isLoggedIn) {
          return null;
        }

        if (item.type === "divider") {
          return <hr key={index} />;
        }

        if (item.action === "logout") {
          return (
            <div
              key={index}
              className="dropdown-item"
              onClick={onLogout}
              style={{ cursor: "pointer" }}
            >
              <i className={item.iconClass}></i>
              <span>{item.text}</span>
            </div>
          );
        }

        return (
          <Link key={index} to={item.href} className="dropdown-item">
            <i className={item.iconClass}></i>
            <span>{item.text}</span>
          </Link>
        );
      })}
    </>
  );
};

export default DropDownItems;
