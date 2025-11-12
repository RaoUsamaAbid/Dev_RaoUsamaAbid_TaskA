export type Faq = {
  id: string;
  title: string;
  body: string;
};

export type SearchResult = {
  id: string;
  title: string;
  snippet: string;
};

export type SearchResponse = {
  results: SearchResult[];
  summary?: string;
  sources?: string[];
  message?: string;
};

export type TokenCounts = Record<string, number>;

export type PreparedFaq = Faq & {
  lowerTitle: string;
  lowerBody: string;
  titleTokenCounts: TokenCounts;
  bodyTokenCounts: TokenCounts;
};
