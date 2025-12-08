import React from "react";
import "./Card.css"; 

const CardImage = ({ src = "", alt = "", className = "" }) => {
  return (
    <div className={`card-image ${className}`.trim()}>
      {src ? <img src={src} alt={alt || "image"} /> : <div style={{height: "100%", background:"#f3f6f8"}} />}
    </div>
  );
};

export default CardImage;
