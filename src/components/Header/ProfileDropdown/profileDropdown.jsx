
import { Link } from "react-router-dom";
import ProfileIcon from "./ProfileIcon/profileIcon";
import DropdownMenu from "./DropDownMenu/dropDown";

const ProfileDropdown = ({ userProfile, onLogout, isLoggedIn }) => {
  return (
    <div className="profile-dropdown">
      <ProfileIcon userProfile={userProfile} />
      <DropdownMenu
        userProfile={userProfile}
        onLogout={onLogout}
        isLoggedIn={isLoggedIn} 
      />
    </div>
  );
};

export default ProfileDropdown;