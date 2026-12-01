import React, { useState } from "react";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import BlogCard from "./components/BlogCard";

import posts from "./data/posts.json";

import "./App.css";

function App() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Get unique categories
  const categories = [
    ...new Set(posts.map((post) => post.category))
  ];

  // Search and filter functionality
  const filteredPosts = posts.filter((post) => {

    const matchSearch = post.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" || post.category === category;

    return matchSearch && matchCategory;

  });

  return (
    <div>

      <Navbar />

      <section className="hero">
        <h1>Welcome to My Blog</h1>
        <p>Explore articles about web development and programming.</p>
      </section>

      <div className="controls">

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <CategoryFilter
          category={category}
          setCategory={setCategory}
          categories={categories}
        />

      </div>

      <h2 className="section-title">
        Latest Blogs ({filteredPosts.length})
      </h2>

      <div className="blog-container">

        {filteredPosts.length > 0 ? (

          filteredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))

        ) : (

          <h3 className="no-result">
            No blog posts found!
          </h3>

        )}

      </div>

    </div>
  );
}

export default App;