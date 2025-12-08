import { useSearchParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function BlogDetails() {
  const [params] = useSearchParams();
  const id = params.get("id");
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/blogs/${id}`)
      .then(res => res.json())
      .then(setBlog)
      .catch(err => console.error("Error:", err));
  }, [id]);

  if (!blog) return <p>Loading blog…</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{blog.title}</h1>
      <h3>{blog.tagline}</h3>
      <p><strong>Author:</strong> {blog.author}</p>
      <p><strong>Date:</strong> {blog.date}</p>
      <p>{blog.intro}</p>
    </div>
  );
}
