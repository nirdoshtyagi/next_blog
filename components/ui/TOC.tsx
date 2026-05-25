"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils/cn";
import type { TOCItem } from "@/types";

export function TOC({ items }: { items: TOCItem[] }) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
            break;
          }
        }
      },
      { rootMargin: "0px 0px -70% 0px" }
    );

    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav className="sticky top-20 text-sm">
      <p className="mb-3 font-semibold text-gray-900 dark:text-gray-100 text-xs uppercase tracking-wider">
        On this page
      </p>
      <ul className="space-y-1.5 max-h-[70vh] overflow-y-auto">
        {items.map((item) => (
          <li
            key={item.id}
            style={{ paddingLeft: `${(item.level - 1) * 12}px` }}
          >
            <a
              href={`#${item.id}`}
              className={cn(
                "block py-0.5 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100",
                "transition-colors truncate",
                active === item.id &&
                  "text-blue-600 dark:text-blue-400 font-medium"
              )}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
