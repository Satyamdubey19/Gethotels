import React from "react";
import Card from "../../Cards/Card";
import CardImage from "../../Cards/CardImage";
import CardContent from "../../Cards/CardContent";
import { Link } from "react-router-dom";
import "./blog.css";

const Blogs = ({ blogs = {} }) => {
  const heading = blogs.heading || "Blogs";
  const posts = Array.isArray(blogs.posts) ? blogs.posts : [];

  if (posts.length === 0) {
    return (
      <section>
        <div className="body-container">
          <h2 id="blogs">{heading}</h2>
          <p>No posts found.</p>
        </div>
      </section>
    );
  }

  const blogContentClasses = {
    container: "card-content blog-card-content",
    title: "blog-title",
    locationClass: "blog-meta",
    descriptionClass: "blog-description",
    ratingRow: "blog-footer-row",
  };

  return (
    <section>
      <div className="body-container">
        <h2 id="blogs">{heading}</h2>

        <div className="blog-grid">
          {posts.map((post, idx) => {
            if (!post || !post.id) return null;

            const href = `/blog-details?id=${encodeURIComponent(post.id)}`;

            const name = post.title || post.label || "Untitled";
            const location = [post.author, post.date]
              .filter(Boolean)
              .join(" • ");
            const description = post.description || "";

            return (
              <div key={post.id ?? `post-${idx}`} style={{ height: "100%" }}>
                <Card
                  href={href}
                  className="blog-card"
                  linkClassName="blog-card-link"
                >
                  <div className="card-image-container">
                    <CardImage
                      src={post.slideshowImages?.[0]}
                      alt={post.alt || name}
                      className="blog-card-image"
                    />
                    {post.label && (
                      <span className="card-badge blog-badge">
                        {post.label}
                      </span>
                    )}
                  </div>

                  <CardContent
                    name={name}
                    location={location}
                    description={description}
                    rating={null}
                    price={null}
                    classes={blogContentClasses}
                  />

                  <div className="card-footer blog-card-footer">
                    <Link
                      to={href}
                      className="read-more-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {post.readMoreText || "Read more →"}
                    </Link>
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Blogs;
