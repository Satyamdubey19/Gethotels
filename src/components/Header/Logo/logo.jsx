import React from "react";
// import "../../../style.css";
import { Link } from "react-router-dom";

const LogoComponent = ({ src, href, alt }) => {
  return (
    <Link to={"/"} className="logo-link">
      <img src={src} alt={alt} className="logo" />
    </Link>
  );
};
export default LogoComponent;
