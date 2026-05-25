import fs from "fs";
import path from "path";
import type { DocPage, SidebarSection } from "@/types";
import matter from "gray-matter";

const GITHUB_API = "https://api.github.com";
const DOCS_OWNER = "github";
const DOCS_REPO = "docs";
const CACHE_DIR = path.join(process.cwd(), "content/github-docs");

export async function fetchGitHubTree(
  owner = DOCS_OWNER,
  repo = DOCS_REPO,
  branch = "main"
) {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3+json",
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const res = await fetch(
    `${GITHUB_API}/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`,
    { headers, next: { revalidate: 3600 } }
  );

  if (!res.ok) throw new Error(`GitHub API error: ${res.status}`);
  return res.json();
}

export async function fetchFileContent(
  owner: string,
  repo: string,
  filePath: string
): Promise<string> {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github.v3.raw",
  };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const url = `${GITHUB_API}/repos/${owner}/${repo}/contents/${filePath}`;
  const res = await fetch(url, { headers, next: { revalidate: 3600 } });

  if (!res.ok) throw new Error(`Cannot fetch ${filePath}: ${res.status}`);
  return res.text();
}

export async function syncGitHubDocs(maxFiles = 50): Promise<number> {
  if (!fs.existsSync(CACHE_DIR)) {
    fs.mkdirSync(CACHE_DIR, { recursive: true });
  }

  const tree = await fetchGitHubTree();
  const mdFiles = (tree.tree as Array<{ path: string; type: string }>)
    .filter(
      (f) =>
        f.type === "blob" &&
        (f.path.endsWith(".md") || f.path.endsWith(".mdx")) &&
        f.path.startsWith("content/")
    )
    .slice(0, maxFiles);

  let synced = 0;
  for (const file of mdFiles) {
    try {
      const content = await fetchFileContent(DOCS_OWNER, DOCS_REPO, file.path);
      const localPath = path.join(
        CACHE_DIR,
        file.path.replace(/^content\//, "")
      );
      const dir = path.dirname(localPath);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(localPath, content, "utf-8");
      synced++;
    } catch {
      // Skip files that fail
    }
  }

  return synced;
}

export function getLocalDocSlugs(): string[][] {
  if (!fs.existsSync(CACHE_DIR)) return [];

  const slugs: string[][] = [];

  function walk(dir: string, base: string[] = []) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        walk(path.join(dir, entry.name), [...base, entry.name]);
      } else if (
        entry.name.endsWith(".md") ||
        entry.name.endsWith(".mdx")
      ) {
        const slug = entry.name.replace(/\.(md|mdx)$/, "");
        slugs.push([...base, slug]);
      }
    }
  }

  walk(CACHE_DIR);
  return slugs;
}

export function getDocBySlug(slugParts: string[]): DocPage | null {
  const tryPaths = [
    path.join(CACHE_DIR, ...slugParts) + ".mdx",
    path.join(CACHE_DIR, ...slugParts) + ".md",
    path.join(CACHE_DIR, ...slugParts, "index.mdx"),
    path.join(CACHE_DIR, ...slugParts, "index.md"),
  ];

  const filePath = tryPaths.find((p) => fs.existsSync(p));
  if (!filePath) return null;

  const source = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(source);

  return {
    title: data.title || slugParts[slugParts.length - 1],
    description: data.description,
    content,
    slug: slugParts,
    path: slugParts.join("/"),
    section: slugParts[0],
  };
}

export function buildDocsSidebar(): SidebarSection[] {
  if (!fs.existsSync(CACHE_DIR)) return [];

  const sections: Record<string, Array<{ title: string; href: string }>> = {};

  function walk(dir: string, base: string[] = []) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      if (entry.isDirectory()) {
        walk(path.join(dir, entry.name), [...base, entry.name]);
      } else if (
        entry.name.endsWith(".md") ||
        entry.name.endsWith(".mdx")
      ) {
        const slug = entry.name.replace(/\.(md|mdx)$/, "");
        const fullSlug = [...base, slug];
        const source = fs.readFileSync(
          path.join(dir, entry.name),
          "utf-8"
        );
        const { data } = matter(source);
        const section = base[0] || "General";

        if (!sections[section]) sections[section] = [];
        sections[section].push({
          title: data.title || slug,
          href: `/docs/${fullSlug.join("/")}`,
        });
      }
    }
  }

  walk(CACHE_DIR);

  return Object.entries(sections).map(([title, items]) => ({
    title: title.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    items: items.map((item) => ({ title: item.title, href: item.href })),
  }));
}
