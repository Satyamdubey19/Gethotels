import { useState, useEffect } from "react";
import Footer from "../Footer/footer";
import Header from "../Header/header";
import "./postReviews.css";
import PostButtons from "./postButtons/postButtons";
import PostCards from "./postCards/postCards";
import { getAllPosts } from "../../api/addUserPost";

const PostReview = ({ data }) => {
  const [postData, setPostData] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAllPosts();
        setPostData(response.data);
        console.log(response.data);
      } catch (error) {
        console.error("Error while fetching post data: ", error);
      }
    };

    fetchData();
  }, []);

  const goToNext = () => {
    const isLastSlide = currentIndex === postData.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const goToPrev = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? postData.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  if (!postData.length) {
    return (
      <>
        <Header headerData={data.header} />
        <main style={{ padding: "2rem", textAlign: "center" }}>
          <h2>Loading posts...</h2>
        </main>
        <Footer footerData={data.footer} />
      </>
    );
  }

  return (
    <>
      <Header headerData={data.header} />
      <main>
        <section>
          <div className="body-container">
            <div className="container">
              <div className="container-view">
                <PostCards postData={postData} currentIndex={currentIndex} />
              </div>
              <PostButtons onNext={goToNext} onPrev={goToPrev} />
            </div>
          </div>
        </section>
      </main>
      <Footer footerData={data.footer} />
    </>
  );
};

export default PostReview;
