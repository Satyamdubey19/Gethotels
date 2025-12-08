import { useState, useEffect } from "react";
import "./../postReviews.css";
import { updateLike, UnlikePost } from "../../../api/addUserPost";
import { getCurrentUser } from "../../../api/profileapi";

const PostLikeBtn = ({ currentPost }) => {
  const postId = currentPost.id || currentPost._id;

  const [likes, setLikes] = useState(currentPost.likes);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    const checkIfLiked = async () => {
      const user = await getCurrentUser();
      const userId = user?.data?.id;

      const alreadyLiked = currentPost.likedByUserIds?.includes(userId);

      setLikes(currentPost.likes);
      setIsLiked(alreadyLiked);
    };

    checkIfLiked();
  }, [currentPost]);

  const handleLike = async () => {
    try {
      if (!isLiked) {
        const res = await updateLike(postId);
        setLikes(res.data.likes);
        setIsLiked(true);
      } else {
        const res = await UnlikePost(postId);
        setLikes(res.data.likes);
        setIsLiked(false);
      }
    } catch (error) {
      console.error("Like action failed: ", error);
    }
  };

  return (
    <div className="like-cmt">
      <div className="like">
        <button
          className={`like-button ${isLiked ? "active" : ""}`}
          onClick={handleLike}
        >
          <i className={`fa-${isLiked ? "solid" : "regular"} fa-heart`}></i>
        </button>
        <span>{likes}</span>
      </div>

      <button>
        <i className="fa-solid fa-comment"></i>
      </button>
    </div>
  );
};

export default PostLikeBtn;
