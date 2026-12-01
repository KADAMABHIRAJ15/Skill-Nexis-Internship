import React from "react";

function BlogCard({ post }) {
  return (
    <div className="blog-card">

      <img src={post.image} alt={post.title} />

      <div className="blog-content">

        <span className="category">
          {post.category}
        </span>

        <h3>{post.title}</h3>

        <p>{post.description}</p>

        <div className="blog-info">
          <span>By {post.author}</span>
          <span>{post.date}</span>
        </div>

        <button>Read More</button>

      </div>
    </div>
  );
}

export default BlogCard;