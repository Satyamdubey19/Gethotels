import Card from "../../Cards/Card";
import CardImage from "../../Cards/CardImage";
import HotelCardContent from "../../Cards/CardContent";
import PostLikeBtn from "../PostLikeBtn/postLikeBtn";
import "./../postReviews.css";

const PostCards = ({ postData = [], currentIndex = 0 }) => {
  const currentPost = postData[currentIndex];

  if (!currentPost) return null;

  const contentProps = {
    name: currentPost.tripInfo || "Untitled trip",
    location: currentPost.location || "",
    description: currentPost.description || "",
    rating: currentPost.rating || {},
    price: currentPost.price || null,
    classes: {
      container: "card-content hotel-card-content",
      title: "",
      locationClass: "name-location",
      descriptionClass: "description description-full",
      ratingRow: "rating-amount",
      priceClass: "",
    },
  };

  return (
    <Card className="card post-card" href="#">
      <CardImage
        src={currentPost.imageUrl}
        alt={currentPost.tripInfo}
        className="post-card-image"
      />

      <div className="card-content-wrapper">
        <HotelCardContent {...contentProps} />

        <div style={{ padding: "0 24px 24px" }}>
<PostLikeBtn 
    key={postData[currentIndex].id} 
    currentPost={postData[currentIndex]} 
/>
        </div>
      </div>
    </Card>
  );
};

export default PostCards;
