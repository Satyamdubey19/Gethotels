import styles from './blog.module.css'


const BlogTitle=({blog})=>{
  return(
    <>
    <h1 id="Title" className={styles.title}>
        {blog.title}
      </h1>
    </>
  )
}

export default BlogTitle;