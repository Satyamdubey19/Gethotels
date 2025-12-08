
const TourGallery = ({ details, alt }) => {
  return (
    <div className="main-image-wrapper">
      <img
        className="main-image"
        id="banner-image"
        src={details.bannerImage}
        alt={alt}
      />
      <div className="duration-badge" id="duration-badge">
        {details.duration}
      </div>
    </div>
  );
};

export default TourGallery;
