
import React from "react";
import { Link } from "react-router-dom";
import UserInfo from "../UserInfo/userinfo";
import DropDownItems from "./DropDownItems/dropdownItems";

const DropdownMenu = ({ userProfile, onLogout, isLoggedIn }) => {
  return (
    <div className="dropdown-menu">
      <UserInfo userProfile={userProfile} />
      <hr />
      <DropDownItems
        userProfile={userProfile}
        onLogout={onLogout}
        isLoggedIn={isLoggedIn}
      />
    </div>
  );
};
export default DropdownMenu;