import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { BlogPost, Frontmatter } from "@/types";

const BLOGS_DIR = path.join(process.cwd(), "content/blogs");

export function ensureBlogsDir() {
  if (!fs.existsSync(BLOGS_DIR)) {
    fs.mkdirSync(BLOGS_DIR, { recursive: true });
  }
}

export function writeBlogFile(
  slug: string,
  frontmatter: Record<string, unknown>,
  content: string
) {
  ensureBlogsDir();

  const lines: string[] = [];
  for (const [k, v] of Object.entries(frontmatter)) {
    if (v === undefined || v === null || v === "") continue;
    if (Array.isArray(v)) {
      if (v.length === 0) continue;
      lines.push(`${k}:`);
      v.forEach((item) => lines.push(`  - ${item}`));
    } else {
      lines.push(`${k}: ${v}`);
    }
  }

  const fileContent = `---\n${lines.join("\n")}\n---\n\n${content}`;
  fs.writeFileSync(path.join(BLOGS_DIR, `${slug}.mdx`), fileContent, "utf-8");
}

export function deleteBlogFile(slug: string) {
  const filePath = path.join(BLOGS_DIR, `${slug}.mdx`);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
}

export function getBlogSlugs(): string[] {
  ensureBlogsDir();
  return fs
    .readdirSync(BLOGS_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f) => f.replace(/\.(mdx|md)$/, ""));
}

export function getBlogBySlug(slug: string): BlogPost | null {
  const mdxPath = path.join(BLOGS_DIR, `${slug}.mdx`);
  const mdPath = path.join(BLOGS_DIR, `${slug}.md`);
  const filePath = fs.existsSync(mdxPath)
    ? mdxPath
    : fs.existsSync(mdPath)
    ? mdPath
    : null;

  if (!filePath) return null;

  const source = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(source);
  const stats = readingTime(content);

  return {
    ...(data as Frontmatter),
    content,
    slug,
    readingTime: stats.text,
  } as BlogPost;
}

export function getAllBlogs(includeDrafts = false): BlogPost[] {
  ensureBlogsDir();
  const slugs = getBlogSlugs();
  return slugs
    .map((slug) => getBlogBySlug(slug))
    .filter(Boolean)
    .filter((b) => includeDrafts || !b!.draft)
    .sort(
      (a, b) => new Date(b!.date).getTime() - new Date(a!.date).getTime()
    ) as BlogPost[];
}
