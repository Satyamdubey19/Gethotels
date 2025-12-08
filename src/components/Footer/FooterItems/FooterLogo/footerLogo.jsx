import React from "react";
// import '../../../../style.css'
import { Link } from "react-router-dom";

const FooterLogo=({src,alt,tagline,href})=>{
  return(
     <div className="footer-column" id="footer-logo">
              <Link to={href} className="logo-link">
                <img src={src} alt={alt} className="logo" />
              </Link>
              <h3 id="tagline">{tagline}</h3>
            </div>
  )
}
export default FooterLogo;