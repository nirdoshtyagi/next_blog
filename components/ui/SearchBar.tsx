"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Search, X, FileText, BookOpen } from "lucide-react";
import Link from "next/link";
import type { SearchResult } from "@/types";
import { cn } from "@/lib/utils/cn";

export function SearchBar({ className }: { className?: string }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const search = useCallback(async (q: string) => {
    if (!q.trim()) { setResults([]); return; }
    setLoading(true);
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data.results || []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const t = setTimeout(() => search(query), 300);
    return () => clearTimeout(t);
  }, [query, search]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <div className="relative flex items-center">
        <Search size={16} className="absolute left-3 text-gray-400 pointer-events-none" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          placeholder="Search docs and blogs..."
          className={cn(
            "w-full pl-9 pr-8 py-2 text-sm rounded-lg border",
            "border-gray-200 dark:border-gray-700",
            "bg-white dark:bg-gray-800",
            "text-gray-900 dark:text-gray-100",
            "placeholder-gray-400 dark:placeholder-gray-500",
            "focus:outline-none focus:ring-2 focus:ring-blue-500",
            "transition-all"
          )}
        />
        {query && (
          <button
            onClick={() => { setQuery(""); setResults([]); }}
            className="absolute right-3 text-gray-400 hover:text-gray-600"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {open && (query || results.length > 0) && (
        <div className={cn(
          "absolute top-full left-0 right-0 mt-2 z-50",
          "bg-white dark:bg-gray-900 rounded-lg shadow-xl",
          "border border-gray-200 dark:border-gray-700",
          "max-h-80 overflow-y-auto"
        )}>
          {loading && (
            <div className="px-4 py-3 text-sm text-gray-500">Searching...</div>
          )}
          {!loading && results.length === 0 && query && (
            <div className="px-4 py-3 text-sm text-gray-500">No results for &quot;{query}&quot;</div>
          )}
          {results.map((r, i) => (
            <Link
              key={i}
              href={r.href}
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-800",
                "border-b border-gray-100 dark:border-gray-800 last:border-0"
              )}
            >
              <span className="mt-0.5 text-gray-400">
                {r.type === "doc" ? <BookOpen size={14} /> : <FileText size={14} />}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                  {r.title}
                </p>
                {r.description && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
                    {r.description}
                  </p>
                )}
                <span className="text-xs text-blue-500 capitalize">{r.type}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
