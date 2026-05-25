import { auth } from "@/lib/auth/auth";
import { redirect, notFound } from "next/navigation";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { BlogEditor } from "@/components/admin/BlogEditor";
import { getBlogBySlug } from "@/lib/mdx/blogFiles";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EditBlogPage({ params }: Props) {
  const session = await auth();
  if (!session) redirect("/admin/login");

  // [id] is the slug
  const { id: slug } = await params;
  const blog = getBlogBySlug(slug);
  if (!blog) notFound();

  const initialData: Record<string, string> = {
    title: blog.title,
    description: blog.description || "",
    slug: blog.slug,
    author: blog.author || "",
    category: blog.category || "General",
    tags: blog.tags?.join(", ") || "",
    image: blog.image || "",
    canonical: blog.canonical || "",
    draft: String(blog.draft !== false),
    content: blog.content || "",
    date: blog.date || "",
  };

  return (
    <AdminLayout>
      <BlogEditor
        mode="edit"
        defaultAuthor={session.user?.name || "Admin"}
        initialData={initialData}
      />
    </AdminLayout>
  );
}
