import styles from './blog.module.css'
import BlogDetails from './blogDetails';
import BlogMainContent from './BlogMainContent';
import BlogTitle from './blogTitle';

const BlogArticle = ({blog}) => {
  return (
    <article className={styles.blogArticle}>
      <BlogTitle blog={blog}/>
      <BlogDetails blog={blog}/>
      <p id="intro" className={styles.intro}>{blog.intro}</p>
      <BlogMainContent blog={blog}/>
    </article>
  );
};

export default BlogArticle;
