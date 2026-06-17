"use client";

import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipeCard";
import useFavorites from "../hooks/useFavorites";

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { addFavorite, removeFavorite, isFavorited } = useFavorites();

  const fetchRecipes = async (query) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      const data = await response.json();

      if (data.meals) {
        setRecipes(data.meals);
      } else {
        setRecipes([]);
        setError("No recipes found. Try a different search.");
      }
    } catch (err) {
      setError("Failed to fetch recipes. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchRandomRecipe = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        "https://www.themealdb.com/api/json/v1/1/random.php"
      );
      const data = await response.json();
      if (data.meals) {
        setRecipes(data.meals);
      }
    } catch (err) {
      setError("Failed to fetch random recipe. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = (recipe) => {
    if (isFavorited(recipe.idMeal)) {
      removeFavorite(recipe.idMeal);
    } else {
      addFavorite(recipe);
    }
  };

  useEffect(() => {
    fetchRecipes("a");
  }, []);

  return (
    <main className="home">
      <div className="home-container">
        <h1>Discover Delicious Recipes</h1>
        <SearchBar onSearch={fetchRecipes} onRandom={fetchRandomRecipe} />

        {error && <div className="error-message">{error}</div>}

        {loading && <div className="loading">Loading recipes...</div>}

        {!loading && recipes.length > 0 && (
          <div className="recipes-grid">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.idMeal}
                recipe={recipe}
                onFavoriteClick={handleFavorite}
                isFavorited={isFavorited(recipe.idMeal)}
              />
            ))}
          </div>
        )}

        {!loading && recipes.length === 0 && !error && (
          <div className="no-results">No recipes to display</div>
        )}
      </div>
    </main>
  );
}

export default Home;
