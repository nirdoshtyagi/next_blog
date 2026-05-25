export interface BlogPost {
  _id?: string;
  title: string;
  description: string;
  content: string;
  slug: string;
  author: string;
  tags: string[];
  category: string;
  image?: string;
  draft: boolean;
  canonical?: string;
  date: string;
  updatedAt?: string;
  readingTime?: string;
  views?: number;
}

export interface DocPage {
  title: string;
  description?: string;
  content: string;
  slug: string[];
  path: string;
  section?: string;
  order?: number;
}

export interface NavItem {
  title: string;
  href?: string;
  items?: NavItem[];
  external?: boolean;
}

export interface SidebarSection {
  title: string;
  items: SidebarItem[];
}

export interface SidebarItem {
  title: string;
  href: string;
  items?: SidebarItem[];
}

export interface SearchResult {
  title: string;
  description?: string;
  href: string;
  type: "doc" | "blog";
  category?: string;
}

export interface SearchIndex {
  id: string;
  title: string;
  description: string;
  content: string;
  href: string;
  type: "doc" | "blog";
  tags?: string[];
  category?: string;
}

export interface User {
  _id?: string;
  email: string;
  name: string;
  role: "super_admin" | "editor";
  createdAt?: string;
}

export interface Frontmatter {
  title: string;
  description?: string;
  date?: string;
  author?: string;
  tags?: string[];
  image?: string;
  draft?: boolean;
  canonical?: string;
  slug?: string;
  category?: string;
  order?: number;
}

export interface TOCItem {
  id: string;
  text: string;
  level: number;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  pages: number;
}
