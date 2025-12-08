import React, { useState, useEffect } from "react";
// import "../../../style.css";

const Preloader = ({ src }) => {
  const [isHiding, setIsHiding] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    const hideTimer = setTimeout(() => {
      setIsHiding(true);
    }, 2000);

    const removeTimer = setTimeout(() => {
      setIsRemoved(true);
    }, 2700);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (isRemoved) {
    return null;
  }

  return (
    <div id="preloader" className={isHiding ? "preloader-hidden" : ""}>
      <img src={src} alt="Loading..." />
    </div>
  );
};

export default Preloader;
