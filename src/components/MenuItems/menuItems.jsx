import React from "react";
import "../../style.css";
const MenuItem = ({ href, text }) => {
  return (
    <a href={href} className="menu-item">
      {text}
    </a>
  );
};

export default MenuItem;
