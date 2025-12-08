import SearchBar from "./SearchBar";
import NotificationDropdown from "./NotificationDropDown";
import ProfileDropdown from "./ProfileDropDown";

const Header = ({ onToggleMenu, onLogout, onQueryClick, handleLogOut }) => {
  return (
    <header className="main-header">
      <div className="header-left">
        <button
          className="menu-toggle-btn"
          id="menu-toggle"
          onClick={onToggleMenu}
        >
          <i className="fa-solid fa-bars"></i>
        </button>
        <SearchBar />
      </div>

      <div className="header-right">
        <NotificationDropdown onQueryClick={onQueryClick} />
        <ProfileDropdown handleLogOut={handleLogOut} />
      </div>
    </header>
  );
};

export default Header;