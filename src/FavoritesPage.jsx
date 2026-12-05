// src/FavoritesPage.jsx
import { books } from "./books";
import { useFavorites } from "./useFavorites";

export default function FavoritesPage() {
  const { favoriteIds, removeFavorite } = useFavorites();

  // Выбираем только добавленные книги
  const selected = books.filter((book) => favoriteIds.includes(book.id));

  return (
    <section>
      <h1>Избранное</h1>
      {selected.length === 0 && <p>Избранное пусто</p>}
      {selected.map((book) => (
        <article key={book.id} style={{ marginBottom: "8px" }}>
          <span>{book.title} </span>
          <button onClick={() => removeFavorite(book.id)}>Удалить</button>
        </article>
      ))}
    </section>
  );
}