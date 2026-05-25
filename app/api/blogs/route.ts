import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";
import { getAllBlogs, writeBlogFile } from "@/lib/mdx/blogFiles";
import type { Frontmatter } from "@/types";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const tag = searchParams.get("tag");
  const category = searchParams.get("category");
  const includeDrafts = searchParams.get("drafts") === "true";

  let blogs = getAllBlogs(includeDrafts);
  if (tag) blogs = blogs.filter((b) => b.tags?.includes(tag));
  if (category) blogs = blogs.filter((b) => b.category === category);

  return NextResponse.json({ blogs, total: blogs.length });
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { title, description, content, slug, author, tags, category, image, draft, canonical } = body;

  if (!title || !description || !content || !slug) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const frontmatter: Frontmatter = {
    title,
    description,
    date: new Date().toISOString().split("T")[0],
    author: author || "Admin",
    tags: Array.isArray(tags) ? tags : (tags || "").split(",").map((t: string) => t.trim()).filter(Boolean),
    category: category || "General",
    image: image || undefined,
    draft: draft !== false,
    canonical: canonical || undefined,
    slug,
  };

  try {
    writeBlogFile(slug, frontmatter as unknown as Record<string, unknown>, content);
    return NextResponse.json({ slug }, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
