import Fuse from "fuse.js";
import type { SearchIndex, SearchResult } from "@/types";

let searchIndex: SearchIndex[] = [];
let fuse: Fuse<SearchIndex> | null = null;

export function buildSearchIndex(items: SearchIndex[]) {
  searchIndex = items;
  fuse = new Fuse(items, {
    keys: [
      { name: "title", weight: 3 },
      { name: "description", weight: 2 },
      { name: "content", weight: 1 },
      { name: "tags", weight: 1.5 },
      { name: "category", weight: 1 },
    ],
    threshold: 0.4,
    includeScore: true,
    ignoreLocation: true,
    minMatchCharLength: 2,
  });
}

export function search(query: string, limit = 10): SearchResult[] {
  if (!fuse || !query.trim()) return [];

  const results = fuse.search(query, { limit });

  return results.map(({ item }) => ({
    title: item.title,
    description: item.description,
    href: item.href,
    type: item.type,
    category: item.category,
  }));
}

export function getSearchIndex(): SearchIndex[] {
  return searchIndex;
}
