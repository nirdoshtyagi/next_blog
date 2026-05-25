import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";
import { getBlogBySlug, writeBlogFile, deleteBlogFile } from "@/lib/mdx/blogFiles";
import type { Frontmatter } from "@/types";

// [id] here is actually the slug
interface Props {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: Props) {
  const { id: slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ blog });
}

export async function PUT(req: NextRequest, { params }: Props) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id: slug } = await params;
  const body = await req.json();

  const frontmatter: Frontmatter = {
    title: body.title,
    description: body.description,
    date: body.date || new Date().toISOString().split("T")[0],
    author: body.author || "Admin",
    tags: Array.isArray(body.tags) ? body.tags : (body.tags || "").split(",").map((t: string) => t.trim()).filter(Boolean),
    category: body.category || "General",
    image: body.image || undefined,
    draft: body.draft !== false,
    canonical: body.canonical || undefined,
    slug,
  };

  try {
    writeBlogFile(slug, frontmatter as unknown as Record<string, unknown>, body.content);
    return NextResponse.json({ slug });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Props) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id: slug } = await params;
  try {
    deleteBlogFile(slug);
    return NextResponse.json({ message: "Deleted" });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
