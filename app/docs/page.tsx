import Link from "next/link";
import { BookOpen, ArrowRight, RefreshCw } from "lucide-react";
import { buildDocsSidebar } from "@/lib/github/sync";
import { generateSEOMetadata } from "@/lib/seo/metadata";

export const metadata = generateSEOMetadata({
  title: "Documentation",
  description: "Browse the documentation — GitHub Docs synced and locally authored content.",
});

export default function DocsIndexPage() {
  const sections = buildDocsSidebar();
  const hasContent = sections.length > 0;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Documentation</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
          Browse the complete documentation. Use the search bar or navigate via the sidebar on any doc page.
        </p>
      </div>

      {!hasContent && (
        <div className="text-center py-20 border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl">
          <BookOpen size={40} className="mx-auto text-gray-300 dark:text-gray-600 mb-4" />
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
            No docs synced yet
          </h2>
          <p className="text-gray-500 dark:text-gray-500 mb-6">
            Sync documentation from GitHub to populate this page.
          </p>
          <Link
            href="/api/github-sync"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700 transition-colors"
          >
            <RefreshCw size={14} /> Sync Docs
          </Link>
        </div>
      )}

      {hasContent && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map((section) => (
            <div
              key={section.title}
              className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-md transition-all"
            >
              <h2 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center justify-between">
                {section.title}
                <span className="text-xs text-gray-400 font-normal">
                  {section.items.length} articles
                </span>
              </h2>
              <ul className="space-y-2">
                {section.items.slice(0, 5).map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      <ArrowRight size={12} />
                      {item.title}
                    </Link>
                  </li>
                ))}
                {section.items.length > 5 && (
                  <li>
                    <Link
                      href={section.items[0].href}
                      className="text-xs text-blue-500 hover:underline"
                    >
                      +{section.items.length - 5} more
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
