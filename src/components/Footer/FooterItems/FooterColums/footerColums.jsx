import React from "react";
import { Link } from "react-router-dom";
// import "../../../../style.css";

const FooterColums = ({ footerData }) => {
  return (
    <>
      {footerData.columns.map((column, index) => (
        <div key={index} className="footer">
          <h2 className="footer-heading">{column.heading}</h2>
          <ul className="footer-list">
            {column.links.map((link, linkIndex) => (
              <li key={linkIndex}>
                <Link to={link.href}>{link.text}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className="footer-column">
        <h2 className="footer-heading">Follow Us</h2>
        <ul className="footer-list">
          <li className="social-icons">
            {footerData.socialIcons.map((icon, iconIndex) => (
              <a
                key={iconIndex}
                href={icon.href}
                className={icon.class}
                aria-label={`Follow us on ${icon.name}`}
              ></a>
            ))}
          </li>
        </ul>
      </div>
    </>
  );
};

export default FooterColums;
