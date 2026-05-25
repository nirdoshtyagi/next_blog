import { BlogCard } from "@/components/blog/BlogCard";
import { getAllBlogs } from "@/lib/mdx/blogFiles";
import { generateSEOMetadata } from "@/lib/seo/metadata";

export const metadata = generateSEOMetadata({
  title: "Blog",
  description: "Articles, tutorials, and insights from the GitDocs team.",
});

export default function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string; category?: string; page?: string }>;
}) {
  const allPosts = getAllBlogs();

  return (
    <BlogPageContent allPosts={allPosts} searchParams={searchParams} />
  );
}

async function BlogPageContent({
  allPosts,
  searchParams,
}: {
  allPosts: import("@/types").BlogPost[];
  searchParams: Promise<{ tag?: string; category?: string; page?: string }>;
}) {
  const params = await searchParams;
  const { tag, category } = params;

  let posts = allPosts;
  if (tag) posts = posts.filter((p) => p.tags?.includes(tag));
  if (category) posts = posts.filter((p) => p.category === category);

  const allTags = [...new Set(allPosts.flatMap((p) => p.tags || []))];
  const allCategories = [...new Set(allPosts.map((p) => p.category).filter(Boolean))];
  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">Blog</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Articles, tutorials, and technical insights.
        </p>
      </div>

      {/* Filters */}
      {(allTags.length > 0 || allCategories.length > 0) && (
        <div className="flex flex-wrap gap-2 mb-8">
          <a
            href="/blog"
            className={`px-3 py-1 text-sm rounded-full border transition-colors ${
              !tag && !category
                ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900 border-gray-900 dark:border-white"
                : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-400"
            }`}
          >
            All
          </a>
          {allCategories.map((cat) => (
            <a
              key={cat}
              href={`/blog?category=${cat}`}
              className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                category === cat
                  ? "bg-blue-600 text-white border-blue-600"
                  : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-gray-400"
              }`}
            >
              {cat}
            </a>
          ))}
          {allTags.slice(0, 8).map((t) => (
            <a
              key={t}
              href={`/blog?tag=${t}`}
              className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                tag === t
                  ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
                  : "border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-500 hover:border-gray-400"
              }`}
            >
              #{t}
            </a>
          ))}
        </div>
      )}

      {posts.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          <p className="text-lg">No posts found.</p>
          {(tag || category) && (
            <a href="/blog" className="mt-4 inline-block text-blue-500 hover:underline">
              Clear filters
            </a>
          )}
        </div>
      )}

      {/* Featured post */}
      {featured && !tag && !category && (
        <div className="mb-10">
          <BlogCard post={featured} variant="featured" />
        </div>
      )}

      {/* Grid */}
      {rest.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(tag || category ? posts : rest).map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
