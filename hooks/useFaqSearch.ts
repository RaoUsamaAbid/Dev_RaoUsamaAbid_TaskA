import { useCallback, useState } from "react";

import type { SearchResponse, SearchResult } from "@/lib/search/types";

type UseFaqSearchState = {
  results: SearchResult[];
  summary: string | null;
  sources: string[];
  statusMessage: string | null;
  error: string | null;
  isLoading: boolean;
  hasSearched: boolean;
};

type UseFaqSearch = UseFaqSearchState & {
  search: (rawQuery: string) => Promise<void>;
};

const INITIAL_STATE: UseFaqSearchState = {
  results: [],
  summary: null,
  sources: [],
  statusMessage: null,
  error: null,
  isLoading: false,
  hasSearched: false,
};

export const useFaqSearch = (): UseFaqSearch => {
  const [results, setResults] = useState<SearchResult[]>(INITIAL_STATE.results);
  const [summary, setSummary] = useState<string | null>(INITIAL_STATE.summary);
  const [sources, setSources] = useState<string[]>(INITIAL_STATE.sources);
  const [statusMessage, setStatusMessage] = useState<string | null>(INITIAL_STATE.statusMessage);
  const [error, setError] = useState<string | null>(INITIAL_STATE.error);
  const [isLoading, setIsLoading] = useState(INITIAL_STATE.isLoading);
  const [hasSearched, setHasSearched] = useState(INITIAL_STATE.hasSearched);

  const resetPayload = useCallback(() => {
    setResults(INITIAL_STATE.results);
    setSummary(INITIAL_STATE.summary);
    setSources(INITIAL_STATE.sources);
    setStatusMessage(INITIAL_STATE.statusMessage);
  }, []);

  const search = useCallback(async (rawQuery: string) => {
    const trimmedQuery = rawQuery.trim();

    if (!trimmedQuery) {
      resetPayload();
      setError("Please enter a search term.");
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    setStatusMessage(null);
    setHasSearched(true);

    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: trimmedQuery }),
      });

      const data: SearchResponse = await response.json();

      if (!response.ok) {
        resetPayload();
        setError(data?.message ?? "Search failed. Please try again.");
        return;
      }

      setResults(data.results);
      setSummary(data.summary ?? null);
      setSources(data.sources ?? []);
      setStatusMessage(
        data.message ??
          (data.results.length === 0
            ? "No matches found."
            : `Found ${data.results.length} match${data.results.length === 1 ? "" : "es"}.`)
      );
    } catch (err) {
      console.error(err);
      resetPayload();
      setError("Unable to reach the server. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [resetPayload]);

  return {
    results,
    summary,
    sources,
    statusMessage,
    error,
    isLoading,
    hasSearched,
    search,
  };
};
