"use client";

import { Link } from "react-router-dom";

function RecipeCard({ recipe, onFavoriteClick, isFavorited }) {
  return (
    <div className="recipe-card">
      <div className="recipe-image-container">
        <img
          src={recipe.strMealThumb || "/placeholder.svg"}
          alt={recipe.strMeal}
          className="recipe-image"
        />
        <button
          className={`favorite-button ${isFavorited ? "favorited" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            onFavoriteClick(recipe);
          }}
          title={isFavorited ? "Remove from favorites" : "Add to favorites"}
        >
          {isFavorited ? "❤️" : "🤍"}
        </button>
      </div>
      <div className="recipe-content">
        <h3 className="recipe-name">{recipe.strMeal}</h3>
        <p className="recipe-category">{recipe.strCategory}</p>
        <p className="recipe-area">{recipe.strArea}</p>
        <Link to={`/recipe/${recipe.idMeal}`} className="recipe-link">
          View Recipe
        </Link>
      </div>
    </div>
  );
}

export default RecipeCard;
