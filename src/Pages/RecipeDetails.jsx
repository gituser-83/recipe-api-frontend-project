"use client";

import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import useFavorites from "../hooks/useFavorites";

function RecipeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { addFavorite, removeFavorite, isFavorited } = useFavorites();

  useEffect(() => {
    const fetchRecipeDetails = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = await response.json();

        if (data.meals) {
          setRecipe(data.meals[0]);
        } else {
          setError("Recipe not found.");
        }
      } catch (err) {
        setError("Failed to fetch recipe details.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipeDetails();
  }, [id]);

  const getIngredients = () => {
    if (!recipe) return [];

    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];

      if (ingredient && ingredient.trim()) {
        ingredients.push({
          ingredient: ingredient.trim(),
          measure: measure ? measure.trim() : "",
        });
      }
    }
    return ingredients;
  };

  const handleFavorite = () => {
    if (isFavorited(recipe.idMeal)) {
      removeFavorite(recipe.idMeal);
    } else {
      addFavorite(recipe);
    }
  };

  const extractYouTubeId = (url) => {
    if (!url) return null;
    const match = url.match(
      /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/
    );
    return match ? match[1] : null;
  };

  if (loading)
    return (
      <main className="recipe-details">
        <div className="loading">Loading recipe...</div>
      </main>
    );
  if (error)
    return (
      <main className="recipe-details">
        <div className="error-message">{error}</div>
      </main>
    );
  if (!recipe)
    return (
      <main className="recipe-details">
        <div className="error-message">Recipe not found</div>
      </main>
    );

  const youtubeId = extractYouTubeId(recipe.strYoutube);
  const ingredients = getIngredients();

  return (
    <main className="recipe-details">
      <div className="recipe-details-container">
        <button className="back-button" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="recipe-header">
          <div className="recipe-image-section">
            <img
              src={recipe.strMealThumb || "/placeholder.svg"}
              alt={recipe.strMeal}
            />
            <button
              className={`large-favorite-button ${
                isFavorited(recipe.idMeal) ? "favorited" : ""
              }`}
              onClick={handleFavorite}
            >
              {isFavorited(recipe.idMeal)
                ? "❤️ Favorited"
                : "🤍 Add to Favorites"}
            </button>
          </div>

          <div className="recipe-info">
            <h1>{recipe.strMeal}</h1>
            <p className="category-tag">{recipe.strCategory}</p>
            <p className="area-tag">{recipe.strArea}</p>

            <div className="recipe-meta">
              <div className="meta-item">
                <span className="meta-label">Category:</span>
                <span className="meta-value">{recipe.strCategory}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Cuisine:</span>
                <span className="meta-value">{recipe.strArea}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="recipe-body">
          <div className="ingredients-section">
            <h2>Ingredients</h2>
            <ul className="ingredients-list">
              {ingredients.map((item, index) => (
                <li key={index}>
                  <span className="ingredient-name">{item.ingredient}</span>
                  <span className="ingredient-measure">{item.measure}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="instructions-section">
            <h2>Instructions</h2>
            <p className="instructions-text">{recipe.strInstructions}</p>
          </div>
        </div>

        {youtubeId && (
          <div className="video-section">
            <h2>Video Tutorial</h2>
            <div className="video-container">
              <iframe
                width="100%"
                height="400"
                src={`https://www.youtube.com/embed/${youtubeId}`}
                title="Recipe Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default RecipeDetails;
