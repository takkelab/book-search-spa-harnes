import type React from "react";

interface SearchFormProps {
  onSearch: (query: string) => void;
}

export function SearchForm({ onSearch }: SearchFormProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const rawQuery = data.get("query");
    const query = typeof rawQuery === "string" ? rawQuery : "";
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="search-form">
      <label htmlFor="search-input" className="search-label">
        キーワード
      </label>
      <div className="search-row">
        <input
          id="search-input"
          type="text"
          name="query"
          placeholder="書籍を検索..."
          className="search-input"
          autoComplete="off"
        />
        <button type="submit" className="search-button">
          検索
        </button>
      </div>
    </form>
  );
}
