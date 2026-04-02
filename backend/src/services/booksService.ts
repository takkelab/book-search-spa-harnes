import type { Book, SearchResponse } from "@app/shared/types";
import { GoogleBooksResponseSchema } from "../schemas/googleBooks.js";

const GOOGLE_BOOKS_API_BASE = "https://www.googleapis.com/books/v1/volumes";

function stripHtmlTags(html: string): string {
  return html.replace(/<[^>]*>/g, "");
}

function mapToBook(item: { id: string; volumeInfo?: {
  title?: string;
  authors?: string[];
  publisher?: string;
  publishedDate?: string;
  description?: string;
  imageLinks?: { thumbnail?: string };
} }): Book {
  const info = item.volumeInfo ?? {};
  const rawDescription = info.description ?? null;
  const description =
    rawDescription !== null ? stripHtmlTags(rawDescription) : null;

  return {
    id: item.id,
    title: info.title ?? "不明",
    authors: info.authors ?? [],
    publisher: info.publisher ?? null,
    publishedDate: info.publishedDate ?? null,
    description,
    thumbnailUrl: info.imageLinks?.thumbnail ?? null,
  };
}

export async function searchBooks(query: string): Promise<SearchResponse> {
  const apiKey = process.env.GOOGLE_BOOKS_API_KEY;
  const url = new URL(GOOGLE_BOOKS_API_BASE);
  url.searchParams.set("q", query);
  url.searchParams.set("maxResults", "10");
  if (apiKey) {
    url.searchParams.set("key", apiKey);
  }

  const response = await fetch(url.toString());
  if (!response.ok) {
    throw new Error(
      `Google Books API returned status ${String(response.status)}`
    );
  }

  const rawData: unknown = await response.json();
  const parseResult = GoogleBooksResponseSchema.safeParse(rawData);

  if (!parseResult.success) {
    throw new Error("Failed to parse Google Books API response");
  }

  const data = parseResult.data;
  const items = data.items ?? [];
  const books = items.map(mapToBook);

  return {
    books,
    totalItems: data.totalItems ?? 0,
  };
}
