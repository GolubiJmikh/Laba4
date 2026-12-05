// src/BookCard.jsx
import { Link } from "react-router";

export default function BookCard({ book, isFavorite, onAdd }) {
  return (
    <article style={{ border: "1px solid #ddd", margin: "10px 0", padding: "10px" }}>
      <h2>
        <Link to={`/books/${book.id}`}>{book.title}</Link>
      </h2>
      <p>Автор: {book.author}</p>
      <button disabled={isFavorite} onClick={() => onAdd(book.id)}>
        {isFavorite ? "В избранном" : "В избранное"}
      </button>
    </article>
  );
}