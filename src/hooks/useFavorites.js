"use client";

import { useState, useEffect } from "react";

function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch (e) {
        console.error("Error loading favorites:", e);
      }
    }
  }, []);

  const saveFavorites = (newFavorites) => {
    setFavorites(newFavorites);
    localStorage.setItem("favorites", JSON.stringify(newFavorites));
  };

  const addFavorite = (recipe) => {
    const exists = favorites.find((fav) => fav.idMeal === recipe.idMeal);
    if (!exists) {
      saveFavorites([...favorites, recipe]);
    }
  };

  const removeFavorite = (recipeId) => {
    saveFavorites(favorites.filter((fav) => fav.idMeal !== recipeId));
  };

  const isFavorited = (recipeId) => {
    return favorites.some((fav) => fav.idMeal === recipeId);
  };

  return {
    favorites,
    addFavorite,
    removeFavorite,
    isFavorited,
  };
}

export default useFavorites;
