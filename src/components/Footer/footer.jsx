import React from "react";
// import "../../style.css"
import FooterItems from "./FooterItems/footerItems";
import FooterPara from "./FooterPara/footerPara"


const Footer=({footerData})=>{
  return(
    <footer>
      <section>
       <FooterItems footerData={footerData} />
      </section>
     <FooterPara footerData={footerData} />
    </footer>

    
  )
}

export default Footer;