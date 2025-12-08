import ".././../../style.css";
import React from "react";
import FooterLogo from "./FooterLogo/footerLogo";
import FooterColums from "./FooterColums/footerColums";

const FooterItems = ({ footerData }) => {
  return (
    <div className="body-container">
      <div className="footer-style">
        <FooterLogo
          src={footerData.logo.src}
          alt={footerData.logo.alt}
          tagline={footerData.tagline}
          href={"/"}
        />

       <FooterColums footerData={footerData} />
      </div>
    </div>
  );
};
export default FooterItems;
