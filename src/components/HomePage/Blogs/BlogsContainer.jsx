import React, { useEffect, useState } from "react";
import Blogs from "../Blogs/blogsList";

const BlogsContainer = () => {
  const [blogsData, setBlogsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      setError(null);

      try {
        
        const res = await fetch("/api/blogs", { headers: { Accept: "application/json" } });

        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(`HTTP ${res.status} - ${res.statusText} ${text}`);
        }

        const json = await res.json();

       
        let normalized = json;
        if (Array.isArray(json)) {
          normalized = { heading: "Read the Blogs", posts: json };
        }

        if (mounted) setBlogsData(normalized);
      } catch (err) {
        console.error("Failed to load blogs:", err);
        if (mounted) setError(err.message || "Failed to load blogs");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => { mounted = false; };
  }, []);

  if (loading) return <div>Loading blogs…</div>;
  if (error) return <div className="error">Error loading blogs: {error}</div>;

  return <Blogs blogs={blogsData} />;
};

export default BlogsContainer;
