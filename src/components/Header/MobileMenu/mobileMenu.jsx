import React from "react";
// import '../../../style.css'
import { Link } from "react-router-dom";


const MobileMenu=({menuItems})=>{
  return(
    <div className="mobile-nav-content" >
          {menuItems.map((link, index) => (
            <Link key={index} to={link.href} >
              {link.text}
            </Link>
          ))}
     </div>
  )
}
export default MobileMenu;