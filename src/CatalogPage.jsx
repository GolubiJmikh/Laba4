// src/CatalogPage.jsx
import { books } from "./books";
import { useFavorites } from "./useFavorites";
import BookCard from "./BookCard";

export default function CatalogPage() {
  const { favoriteIds, addFavorite } = useFavorites();

  return (
    <section>
      <h1>Каталог книг</h1>
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          isFavorite={favoriteIds.includes(book.id)}
          onAdd={addFavorite}
        />
      ))}
    </section>
  );
}