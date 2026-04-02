import { useState, useCallback } from "react";
import type { Book } from "@app/shared/types";
import { fetchBooks } from "../api/booksApi";

type SearchStatus = "idle" | "loading" | "success" | "error";

interface SearchState {
  status: SearchStatus;
  books: Book[];
  totalItems: number;
  errorMessage: string | null;
}

interface UseBookSearchReturn {
  status: SearchStatus;
  books: Book[];
  totalItems: number;
  errorMessage: string | null;
  search: (query: string) => Promise<void>;
}

function getErrorMessage(err: unknown): string {
  if (err instanceof TypeError) {
    // fetch が投げる TypeError はネットワークエラー
    return "通信エラーが発生しました。ネットワーク接続を確認してください。";
  }
  if (err instanceof Error && err.message.startsWith("server_error:5")) {
    return "サーバーエラーが発生しました。しばらく時間をおいて再度お試しください。";
  }
  return "予期しないエラーが発生しました。";
}

export function useBookSearch(): UseBookSearchReturn {
  const [state, setState] = useState<SearchState>({
    status: "idle",
    books: [],
    totalItems: 0,
    errorMessage: null,
  });

  const search = useCallback(async (query: string) => {
    if (query.trim() === "") return;

    setState({ status: "loading", books: [], totalItems: 0, errorMessage: null });

    try {
      const result = await fetchBooks(query.trim());
      setState({
        status: "success",
        books: result.books,
        totalItems: result.totalItems,
        errorMessage: null,
      });
    } catch (err) {
      setState({
        status: "error",
        books: [],
        totalItems: 0,
        errorMessage: getErrorMessage(err),
      });
    }
  }, []);

  return {
    status: state.status,
    books: state.books,
    totalItems: state.totalItems,
    errorMessage: state.errorMessage,
    search,
  };
}
