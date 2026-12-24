export type SearchResult = {
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
};

type SearchResponse = {
  docs: SearchResult[];
};

export async function searchBooks(query: string, signal: AbortSignal): Promise<SearchResult[]> {
  const apiURL = new URL(
    "https://openlibrary.org/search.json?limit=10&fields=title,author_name,first_publish_year,cover_i",
  );
  apiURL.searchParams.set("q", query);
  const response = await fetch(apiURL.toString(), { signal });
  if (!response.ok) {
    throw new Error(`Response ${response.status}`);
  }
  const data: SearchResponse = await response.json();
  return data.docs;
}
