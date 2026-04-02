import type { Book } from "@app/shared/types";

interface BookCardProps {
  book: Book;
}

function truncateDescription(text: string): string {
  if (text.length <= 150) return text;
  return `${text.slice(0, 150)}...`;
}

export function BookCard({ book }: BookCardProps) {
  const authorsText =
    book.authors.length > 0 ? book.authors.join(", ") : "不明";
  const publisherText = book.publisher ?? "不明";
  const publishedDateText = book.publishedDate ?? "不明";
  const descriptionText =
    book.description !== null ? truncateDescription(book.description) : null;

  return (
    <article className="book-card">
      <div className="book-card-thumbnail">
        {book.thumbnailUrl !== null ? (
          <img src={book.thumbnailUrl} alt={book.title} />
        ) : (
          <div className="book-card-no-image">No Image</div>
        )}
      </div>
      <div className="book-card-info">
        <h2 className="book-card-title">{book.title}</h2>
        <dl className="book-card-meta">
          <dt>著者</dt>
          <dd>{authorsText}</dd>
          <dt>出版社</dt>
          <dd>{publisherText}</dd>
          <dt>出版日</dt>
          <dd>{publishedDateText}</dd>
        </dl>
        {descriptionText !== null && (
          <p className="book-card-description">{descriptionText}</p>
        )}
      </div>
    </article>
  );
}
