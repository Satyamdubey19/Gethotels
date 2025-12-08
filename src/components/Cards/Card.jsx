import React from "react";
import { Link } from "react-router-dom";
import "./Card.css";

const Card = ({ href = "#", children, className = "", linkClassName = "" }) => {
  return (
    <div className={`card ${className}`.trim()}>
      <Link to={href} className={`card-link ${linkClassName}`.trim()}>
        {children}
      </Link>
    </div>
  );
};

export default Card;
