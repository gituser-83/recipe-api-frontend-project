"use client";
import { useNavigate } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import useFavorites from "../hooks/useFavorites";

function Favorites() {
  const navigate = useNavigate();
  const { favorites, removeFavorite, isFavorited, addFavorite } =
    useFavorites();

  const handleFavorite = (recipe) => {
    if (isFavorited(recipe.idMeal)) {
      removeFavorite(recipe.idMeal);
    } else {
      addFavorite(recipe);
    }
  };

  return (
    <main className="favorites">
      <div className="favorites-container">
        <h1>My Favorite Recipes</h1>

        {favorites.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <p>No favorite recipes yet!</p>
            <button className="browse-button" onClick={() => navigate("/")}>
              Browse Recipes
            </button>
          </div>
        ) : (
          <div className="favorites-grid">
            {favorites.map((recipe) => (
              <RecipeCard
                key={recipe.idMeal}
                recipe={recipe}
                onFavoriteClick={handleFavorite}
                isFavorited={isFavorited(recipe.idMeal)}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default Favorites;
