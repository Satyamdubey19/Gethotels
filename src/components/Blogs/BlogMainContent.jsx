import styles from './blog.module.css'

const BlogMainContent = ({ blog }) => {
  return (
    <div id="main-content-container" className={styles.mainContentContainer}>
      {blog.mainContent.map((block, index) => {
        if (block.type === "heading") {
          return <h2 key={index}>{block.text}</h2>;
        } else if (block.type === "paragraph") {
          return <p key={index}>{block.text}</p>;
        }
        return null;
      })}
    </div>
  );
};
export default BlogMainContent;