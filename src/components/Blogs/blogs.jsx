import React, { useEffect, useState } from "react";
import Header from "../Header/header";
import Footer from "../Footer/footer";
import styles from "./blog.module.css";
import { useParams, useSearchParams } from "react-router-dom";
import BlogSlide from "./blogSlides";
import BlogArticle from "./blogArticle";
import BlogAsideContent from "./blogAside";

const Blogs = ({ data }) => {
  if (!data) return null;
  const [searchParams] = useSearchParams();
  const blogId = searchParams.get("id");
  console.log(blogId);

  const [blog, setBlog] = useState(null);
  const [allBlogs, setAllBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [displayedPosts, setDisplayedPosts] = useState([]);
  const [recommendationTitle, setRecommendationTitle] =
    useState("More For You...");

 useEffect(() => {
  async function fetchBlog() {
    try {
      setLoading(true);

      const res = await fetch(`/api/blogs/${blogId}`);
      if (!res.ok) {
        console.error("Blog not found from backend");
        setBlog(null);
        return;
      }

      const blogData = await res.json();
      setBlog(blogData);                       
      setDisplayedPosts(blogData.recommendations || []);
    } catch (err) {
      console.error("Error fetching blog:", err);
    } finally {
      setLoading(false);
    }
  }

  if (blogId) fetchBlog();
}, [blogId]);


  const handleSearch = (searchTerm) => {
    if (!searchTerm.trim()) {
      setDisplayedPosts(blog?.recommendations || []);
      setRecommendationTitle("More For You...");
      return;
    }

    const filtered = allBlogs.filter((b) =>
      b.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setDisplayedPosts(filtered);
    setRecommendationTitle("Search Results");
  };
  if (!data) return null;
  if (loading) return <div className={styles.bodyContainer}>Loading......</div>;
  if (!blog) return <div className={styles.bodyContainer}>Blog not found.</div>;

  return (
    <div className={styles.blogWrapper}>
      <Header headerData={data.header} />

      <main>
        <BlogSlide blog={blog} />

        <div className={styles}>
          <div className={styles.contentWrapper}>
            <BlogArticle blog={blog} />
            <BlogAsideContent
              blog={blog}
              onSearch={handleSearch}
              displayedPosts={displayedPosts}
              recommendationTitle={recommendationTitle}
            />{" "}
          </div>
        </div>
      </main>
      <Footer footerData={data.footer} />
    </div>
  );
};

export default Blogs;
