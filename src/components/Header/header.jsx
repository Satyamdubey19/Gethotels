import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import LogoComponent from "./Logo/logo";
import DeskTopMenu from "./DesktopMenu/desktopMenu";
import MobileMenu from "./MobileMenu/mobileMenu";
import ProfileDropdown from "./ProfileDropdown/profileDropdown";
import { getCurrentUser, LogoutUser } from "../../api/profileapi";

const Header = ({ headerData }) => {
  const navigate = useNavigate();
  const [loggedInUser, setLoggedInUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await getCurrentUser();
        if (response?.data?.id) {
          setLoggedInUser(response.data);
        }
      } catch (err) {
        setLoggedInUser(null);
      }
    };

    fetchUser();
  }, []);

  const handleLogOut = async () => {
    try {
      await LogoutUser();
      setLoggedInUser(null);
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };

  console.log("Header - loggedInUser:", loggedInUser);
  const profileData = loggedInUser
    ? {
        name: `${loggedInUser.firstName} ${loggedInUser.lastName}`,
        email: loggedInUser.email,
        profilePic: loggedInUser.profilePicUrl || "/default-user.png",
        dropdownMenu: headerData.userProfile.dropdownMenu,
      }
    : {
        name: "Guest",
        email: "Welcome!",
        profilePic: headerData.userProfile.defaultAvatar,
        dropdownMenu: headerData.userProfile.dropdownMenu,
      };

  return (
    <header id="header">
      <div id="page-content">
        <div className="body-container">
          <div className="header-top">
            <LogoComponent
              src={headerData.logo.src}
              alt={headerData.logo.alt}
              href={headerData.logo.href}
            />
            <DeskTopMenu menuItems={headerData.navigation.desktop} />
            <div className="header-actions">
              <div className="mobile-nav">
                <span className="mobile-menu-icon">
                  <i className="fa-solid fa-bars"></i>
                </span>
                <MobileMenu menuItems={headerData.navigation.mobile} />
              </div>

              <div className="profile-wrapper">
                <ProfileDropdown
                  userProfile={profileData}
                  onLogout={handleLogOut}
                  isLoggedIn={!!loggedInUser}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
