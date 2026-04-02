import { useBookSearch } from "../hooks/useBookSearch";
import { SearchForm } from "./SearchForm";
import { BookList } from "./BookList";
import { Spinner } from "./Spinner";

export default function App() {
  const { status, books, errorMessage, search } = useBookSearch();

  return (
    <div className="app">
      <header className="app-header">
        <h1>書籍検索</h1>
      </header>

      <main className="app-main">
        <section className="search-section">
          <SearchForm onSearch={search} />
        </section>

        <section className="result-section">
          {status === "loading" && <Spinner />}

          {status === "error" && errorMessage !== null && (
            <p className="error-message">{errorMessage}</p>
          )}

          {status === "success" && books.length === 0 && (
            <p className="empty-message">該当する書籍が見つかりませんでした</p>
          )}

          {status === "success" && books.length > 0 && (
            <BookList books={books} />
          )}
        </section>
      </main>
    </div>
  );
}
