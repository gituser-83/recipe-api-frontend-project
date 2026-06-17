"use client";

import { useState } from "react";

function SearchBar({ onSearch, onRandom }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
      setQuery("");
    }
  };

  return (
    <div className="search-container">
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search recipes by name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
      <button className="random-button" onClick={onRandom}>
        🎲 Get Random Recipe
      </button>
    </div>
  );
}

export default SearchBar;
