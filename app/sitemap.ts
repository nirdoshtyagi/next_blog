import type { MetadataRoute } from "next";
import { getAllBlogs } from "@/lib/mdx/blogFiles";
import { getLocalDocSlugs } from "@/lib/github/sync";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://your-domain.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const blogs = getAllBlogs();
  const docSlugs = getLocalDocSlugs();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: "daily", priority: 1 },
    { url: `${BASE_URL}/docs`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
  ];

  const blogRoutes: MetadataRoute.Sitemap = blogs.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.date),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const docRoutes: MetadataRoute.Sitemap = docSlugs.map((slug) => ({
    url: `${BASE_URL}/docs/${slug.join("/")}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes, ...docRoutes];
}
