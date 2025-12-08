import { NavLink } from "react-router-dom";

const Sidebar = ({ isOpen }) => {
  const sidebarClassName = `sidebar ${isOpen ? "open" : ""}`;

  return (
    <aside className={sidebarClassName}>
      <div className="sidebar-header">
        <i className="fi fi-rs-hotel"></i>
        <span className="sidebar-header-title">Admin</span>
      </div>
      <nav className="sidebar-nav">
        <NavLink to="/admin" end className="nav-item" data-tab="dashboard">
          <i className="fa-solid fa-chart-pie"></i>
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/admin/bookings" className="nav-item" data-tab="bookings">
          <i className="fa-solid fa-file-invoice"></i>
          <span>Bookings</span>
        </NavLink>
        <NavLink
          to="/admin/inventory"
          className="nav-item"
          data-tab="inventory"
        >
          <i className="fa-solid fa-warehouse"></i>
          <span>Inventory</span>
        </NavLink>
        <NavLink to="/admin/query" className="nav-item" data-tab="query">
          <i className="fa-solid fa-question-circle"></i>
          <span>Query</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
