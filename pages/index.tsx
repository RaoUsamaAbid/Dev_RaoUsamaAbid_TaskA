import { FormEvent, useState } from "react";

import { useFaqSearch } from "@/hooks/useFaqSearch";

const Home = () => {
  const [query, setQuery] = useState("");
  const {
    results,
    summary,
    sources,
    statusMessage,
    error,
    isLoading,
    hasSearched,
    search,
  } = useFaqSearch();

  const handleSearch = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await search(query);
  };

  return (
    <main>
      <div className="container">
        <header>
          <h1>Mini Search Assistant</h1>
          <p className="subtitle">
            Search across experiment learnings and instantly surface the top
            insights.
          </p>
        </header>

        <form onSubmit={handleSearch}>
          <input
            type="text"
            id="search-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try searching for trust badges..."
            aria-label="Search experiments"
            disabled={isLoading}
          />
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Searching…" : "Search"}
          </button>
        </form>

        {error && (
          <div className="status error" role="alert">
            {error}
          </div>
        )}

        {isLoading && (
          <div className="status info" role="status">
            Looking for the best matches…
          </div>
        )}

        {!isLoading && statusMessage && (
          <div className="status info" role="status">
            {statusMessage}
          </div>
        )}

        {!isLoading && !error && results.length > 0 && (
          <section className="results" aria-live="polite">
            {results.map((result) => (
              <article key={result.id} className="result-card">
                <h2>{result.title}</h2>
                <p>{result.snippet}</p>
              </article>
            ))}
          </section>
        )}

        {!isLoading && !error && hasSearched && results.length === 0 && (
          <div className="status info" role="status">
            No results yet. Try another keyword or refine your search terms.
          </div>
        )}

        {!isLoading && !error && summary && (
          <aside className="summary">
            <strong>Summary:</strong>
            <p>{summary}</p>
            {sources.length > 0 && (
              <p>
                <strong>Sources:</strong> {sources.join(", ")}
              </p>
            )}
          </aside>
        )}
      </div>
    </main>
  );
};

export default Home;
