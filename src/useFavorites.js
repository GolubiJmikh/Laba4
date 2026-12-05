// src/useFavorites.js
import { useContext } from "react";
import { FavoritesContext } from "./FavoritesContext";

export function useFavorites() {
  const value = useContext(FavoritesContext);
  if (value === null) {
    throw new Error("useFavorites должен использоваться внутри FavoritesProvider");
  }
  return value;
}