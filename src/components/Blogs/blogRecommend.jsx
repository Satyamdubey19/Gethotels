import React from "react";
import { Link } from "react-router-dom";
import styles from "./blog.module.css";

const BlogRecommend = ({ title, posts }) => {
  if (!posts) return null;

  return (
    <div className={styles.recommendations}>
      <h2 className={styles.seasonTitle}>{title}</h2>
      <ul className={styles.seasonContainer}>
        {posts.length > 0 ? (
          posts.map((r, index) => (
            <li className={styles.seasonItem} key={index}>
              <Link to={`/blog-details?id=${r.id}`}>
                <img
                  src={r.image || r.slideshowImages?.[0]}
                  alt={r.title}
                  className={styles.seasonImage}
                />
                <div className={styles.seasonInfo}>
                  <span className={styles.seasonLabel}>{r.location || ""}</span>
                  <h4>{r.title}</h4>
                  <p className={styles.seasonItemsDescription}>
                    {r.description || r.intro}
                  </p>
                  <span className={styles.readMore}>Read More &rarr;</span>
                </div>
              </Link>
            </li>
          ))
        ) : (
          <li style={{ color: "var(--text-light)", textAlign: "center" }}>
            No results found.
          </li>
        )}
      </ul>
    </div>
  );
};

export default BlogRecommend;
