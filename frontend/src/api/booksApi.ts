import type { Book, SearchResponse } from "@app/shared/types";

const API_BASE = "http://localhost:3001";

type Rec = Record<string, unknown>;

function isRec(v: unknown): v is Rec {
  return typeof v === "object" && v !== null;
}

function isNullOrString(v: unknown): v is string | null {
  return v === null || typeof v === "string";
}

function isBook(value: unknown): value is Book {
  if (!isRec(value)) return false;
  return (
    typeof value["id"] === "string" &&
    typeof value["title"] === "string" &&
    Array.isArray(value["authors"]) &&
    isNullOrString(value["publisher"]) &&
    isNullOrString(value["publishedDate"]) &&
    isNullOrString(value["description"]) &&
    isNullOrString(value["thumbnailUrl"])
  );
}

function isSearchResponse(value: unknown): value is SearchResponse {
  if (!isRec(value)) return false;
  const books = value["books"];
  return (
    typeof value["totalItems"] === "number" &&
    Array.isArray(books) &&
    books.every(isBook)
  );
}

export async function fetchBooks(query: string): Promise<SearchResponse> {
  const url = new URL("/api/books/search", API_BASE);
  url.searchParams.set("q", query);

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(`server_error:${String(response.status)}`);
  }

  const data: unknown = await response.json();
  if (!isSearchResponse(data)) {
    throw new Error("Unexpected response shape from backend");
  }
  return data;
}
