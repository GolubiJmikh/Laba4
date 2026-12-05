// src/BookPage.jsx
import { Link, useParams } from "react-router";
import { books } from "./books";
import { useFavorites } from "./useFavorites";
import BookCard from "./BookCard";

export default function BookPage() {
  const { id } = useParams();
  const { favoriteIds, addFavorite } = useFavorites();

  // Ищем книгу по id из параметров URL
  const book = books.find((b) => b.id === Number(id));

  if (!book) {
    return (
      <section>
        <p>Книга не найдена</p>
        <Link to="/">Все книги</Link>
      </section>
    );
  }

  return (
    <section>
      <BookCard
        book={book}
        isFavorite={favoriteIds.includes(book.id)}
        onAdd={addFavorite}
      />
      <p>
        <Link to="/">← Все книги</Link>
      </p>
    </section>
  );
}