import { NextRequest, NextResponse } from "next/server";
import { getAllBlogs } from "@/lib/mdx/blogFiles";
import { getLocalDocSlugs, getDocBySlug } from "@/lib/github/sync";
import { buildSearchIndex, search } from "@/lib/search/index";
import type { SearchIndex } from "@/types";

let indexBuilt = false;

function ensureIndex() {
  if (indexBuilt) return;

  const items: SearchIndex[] = [];

  // Index blogs
  try {
    const blogs = getAllBlogs();
    for (const blog of blogs) {
      items.push({
        id: `blog-${blog.slug}`,
        title: blog.title,
        description: blog.description || "",
        content: blog.content?.slice(0, 500) || "",
        href: `/blog/${blog.slug}`,
        type: "blog",
        tags: blog.tags,
        category: blog.category,
      });
    }
  } catch {
    // blogs dir may not exist yet
  }

  // Index docs
  try {
    const slugs = getLocalDocSlugs();
    for (const slug of slugs) {
      const doc = getDocBySlug(slug);
      if (doc) {
        items.push({
          id: `doc-${doc.path}`,
          title: doc.title,
          description: doc.description || "",
          content: doc.content?.slice(0, 500) || "",
          href: `/docs/${doc.path}`,
          type: "doc",
        });
      }
    }
  } catch {
    // docs dir may not exist yet
  }

  buildSearchIndex(items);
  indexBuilt = true;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";
  const limit = parseInt(searchParams.get("limit") || "10");

  if (!q.trim()) {
    return NextResponse.json({ results: [] });
  }

  ensureIndex();
  const results = search(q, limit);

  return NextResponse.json({ results });
}
