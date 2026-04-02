import type { Book } from "@app/shared/types";
import { BookCard } from "./BookCard";

interface BookListProps {
  books: Book[];
}

export function BookList({ books }: BookListProps) {
  return (
    <ul className="book-list">
      {books.map((book) => (
        <li key={book.id}>
          <BookCard book={book} />
        </li>
      ))}
    </ul>
  );
}
