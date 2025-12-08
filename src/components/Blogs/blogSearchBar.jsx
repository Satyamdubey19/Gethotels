import { useState } from "react";
import styles from "./blog.module.css";

const BlogSearchBar = ({ onSearch }) => {
  const [search, setSearch] = useState("");

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    onSearch(value);
  }; 

  return (
    <div className={styles.searchbar}>
      <input
        type="text"
        className={styles.searchInput}
        placeholder="Search all blogs..."
        value={search}
        onChange={handleInputChange}
      />
      <i className={`fa-solid fa-magnifying-glass ${styles.searchIcon}`}></i>
    </div>
  );
};

export default BlogSearchBar;