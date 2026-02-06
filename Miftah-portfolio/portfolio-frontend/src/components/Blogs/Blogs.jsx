import React from "react";
import "./blogs.css";
export default function Blogs() {
  return (
    <section id="blogs" className="blogs section-pt">
      <div className="container">
        <h3>Latest Blog</h3>

        {[1, 2, 3].map((n) => (
          <div className="blog-item" key={n}>
            <h4>Blog Post {n}</h4>
            <img src="/images/blogs/blog-thumbnail.png" alt="" />
          </div>
        ))}
      </div>
    </section>
  );
}
