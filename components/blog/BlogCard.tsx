import Link from "next/link";
import { Calendar, Clock, Tag } from "lucide-react";
import { format } from "date-fns";
import type { BlogPost } from "@/types";
import { cn } from "@/lib/utils/cn";

interface BlogCardProps {
  post: BlogPost;
  variant?: "default" | "featured";
}

export function BlogCard({ post, variant = "default" }: BlogCardProps) {
  const isFeatured = variant === "featured";

  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article
        className={cn(
          "h-full rounded-xl border border-gray-200 dark:border-gray-800",
          "bg-white dark:bg-gray-900",
          "hover:border-gray-300 dark:hover:border-gray-700",
          "hover:shadow-md transition-all duration-200",
          "overflow-hidden",
          isFeatured && "md:flex"
        )}
      >
        {post.image && (
          <div
            className={cn(
              "relative overflow-hidden bg-gray-100 dark:bg-gray-800",
              isFeatured ? "md:w-2/5 h-48 md:h-auto" : "h-48"
            )}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        )}
        <div className={cn("p-6", isFeatured && "md:flex-1 md:p-8")}>
          {post.category && (
            <span className="inline-block text-xs font-medium text-blue-600 dark:text-blue-400 mb-2 uppercase tracking-wide">
              {post.category}
            </span>
          )}
          <h2
            className={cn(
              "font-semibold text-gray-900 dark:text-gray-100 leading-snug mb-2",
              "group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors",
              isFeatured ? "text-2xl" : "text-lg"
            )}
          >
            {post.title}
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-4">
            {post.description}
          </p>
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-gray-500">
            {post.date && (
              <span className="flex items-center gap-1">
                <Calendar size={12} />
                {format(new Date(post.date), "MMM d, yyyy")}
              </span>
            )}
            {post.readingTime && (
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {post.readingTime}
              </span>
            )}
          </div>
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
                >
                  <Tag size={10} />
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </Link>
  );
}
