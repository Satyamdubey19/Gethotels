import RatingStars from "./Rating";
import PriceDisplay from "./PriceDisplay";
import "./CardContent.css";

const HotelCardContent = ({
  name = "",
  location = "",
  description = "",
  rating = {},
  price = null,
  classes = {},
}) => {
  const {
    container = "card-content hotel-card-content",
    title = "",
    locationClass = "name-location",
    descriptionClass = "description",
    ratingRow = "rating-amount",
    ratingClass = "",
    priceClass = "",
  } = classes;

  return (
    <div className={container}>
      <h4 className={title}>{name}</h4>

      <div className={locationClass}>
        <p>{location}</p>
      </div>

      <div className={descriptionClass}>
        <p>{description}</p>
      </div>

      <div className={ratingRow}>
        <RatingStars count={rating?.value} className={ratingClass} />
        <PriceDisplay price={price} className={priceClass} />
      </div>
    </div>
  );
};

export default HotelCardContent;
