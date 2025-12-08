import React from "react";
import { Link } from "react-router-dom"; 
// import '../../../style.css';

const DeskTopMenu = ({ menuItems }) => { 
  return (
    <nav className="desktop-menu" id="desktop-nav">
      {menuItems.map((link, index) => (
        <Link key={index} to={link.href} className="nav-link">
          {link.text}
        </Link>
      ))}
    </nav>
  );
};

export default DeskTopMenu;