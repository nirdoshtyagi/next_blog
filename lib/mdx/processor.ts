import matter from "gray-matter";
import readingTime from "reading-time";
import type { Frontmatter, TOCItem } from "@/types";

export function extractTOC(content: string): TOCItem[] {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const toc: TOCItem[] = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2].replace(/[*_`[\]]/g, "");
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .trim();
    toc.push({ id, text, level });
  }

  return toc;
}

export function parseFrontmatter(source: string): {
  data: Frontmatter;
  content: string;
} {
  const { data, content } = matter(source);
  return { data: data as Frontmatter, content };
}

export function getReadingTime(content: string): string {
  return readingTime(content).text;
}
