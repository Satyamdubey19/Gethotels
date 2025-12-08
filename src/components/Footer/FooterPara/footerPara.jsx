import React from "react";
// import '../../../style.css'

const FooterPara=({footerData})=>{
  return(
     <div className="footer-para">
        <p>&copy; {footerData.copyright.year} {footerData.copyright.text}</p>
      </div>
  )
}
export default FooterPara;