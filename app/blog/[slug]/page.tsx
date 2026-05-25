import { notFound } from "next/navigation";
import { format } from "date-fns";
import { Calendar, Clock, User, Tag } from "lucide-react";
import Link from "next/link";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { TOC } from "@/components/ui/TOC";
import { MDXContent } from "@/components/docs/MDXContent";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { SEOHead } from "@/components/seo/SEOHead";
import { getBlogBySlug, getBlogSlugs, getAllBlogs } from "@/lib/mdx/blogFiles";
import { extractTOC, getReadingTime } from "@/lib/mdx/processor";
import {
  generateSEOMetadata,
  generateArticleSchema,
  generateBreadcrumbSchema,
} from "@/lib/seo/metadata";
import { BlogCard } from "@/components/blog/BlogCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};
  return generateSEOMetadata({
    title: post.title,
    description: post.description,
    image: post.image,
    canonical: post.canonical,
    type: "article",
    publishedTime: post.date,
    authors: post.author ? [post.author] : undefined,
    tags: post.tags,
  });
}

export async function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post || post.draft) notFound();

  const toc = extractTOC(post.content || "");
  const readingTime = getReadingTime(post.content || "");

  const allPosts = getAllBlogs();
  const related = allPosts
    .filter((p) => p.slug !== slug && p.tags?.some((t) => post.tags?.includes(t)))
    .slice(0, 3);

  const articleSchema = generateArticleSchema({
    title: post.title,
    description: post.description,
    date: post.date,
    author: post.author || "Admin",
    slug: post.slug,
    image: post.image,
    tags: post.tags,
  });

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Blog", href: "/blog" },
    { name: post.title, href: `/blog/${post.slug}` },
  ]);

  return (
    <>
      <SEOHead schema={[articleSchema, breadcrumbSchema]} />
      <ReadingProgress />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-12">
          <article className="flex-1 min-w-0 max-w-3xl">
            <Breadcrumbs
              items={[
                { label: "Blog", href: "/blog" },
                { label: post.category || "Posts", href: `/blog?category=${post.category}` },
                { label: post.title },
              ]}
            />

            <header className="mt-6 mb-10">
              {post.category && (
                <Link
                  href={`/blog?category=${post.category}`}
                  className="text-xs font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400"
                >
                  {post.category}
                </Link>
              )}
              <h1 className="mt-2 text-4xl font-bold text-gray-900 dark:text-white leading-tight">
                {post.title}
              </h1>
              <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 leading-relaxed">
                {post.description}
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-gray-500 dark:text-gray-400">
                {post.author && (
                  <span className="flex items-center gap-1.5">
                    <User size={14} /> {post.author}
                  </span>
                )}
                {post.date && (
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    {format(new Date(post.date), "MMMM d, yyyy")}
                  </span>
                )}
                <span className="flex items-center gap-1.5">
                  <Clock size={14} /> {readingTime}
                </span>
              </div>
              {post.tags && post.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      href={`/blog?tag=${tag}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                    >
                      <Tag size={10} /> {tag}
                    </Link>
                  ))}
                </div>
              )}
              {post.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={post.image}
                  alt={post.title}
                  className="mt-8 w-full rounded-xl shadow aspect-video object-cover"
                />
              )}
            </header>

            <MDXContent source={post.content || ""} />

            {related.length > 0 && (
              <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                  Related posts
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {related.map((p) => (
                    <BlogCard key={p.slug} post={p} />
                  ))}
                </div>
              </div>
            )}
          </article>

          {toc.length > 0 && (
            <aside className="hidden xl:block w-52 shrink-0">
              <TOC items={toc} />
            </aside>
          )}
        </div>
      </div>
    </>
  );
}
