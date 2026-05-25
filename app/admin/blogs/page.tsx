"use client";

import { useEffect, useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import Link from "next/link";
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react";
import type { BlogPost } from "@/types";

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBlogs = async () => {
    const res = await fetch("/api/blogs?drafts=true");
    const data = await res.json();
    setBlogs(data.blogs || []);
    setLoading(false);
  };

  useEffect(() => { fetchBlogs(); }, []);

  const handleDelete = async (slug: string) => {
    if (!confirm("Delete this post? This cannot be undone.")) return;
    await fetch(`/api/blogs/${slug}`, { method: "DELETE" });
    setBlogs((prev) => prev.filter((b) => b.slug !== slug));
  };

  return (
    <AdminLayout>
      <div className="max-w-5xl">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Blog Posts</h1>
          <Link
            href="/admin/blogs/create"
            className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            <Plus size={14} /> New Post
          </Link>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          {loading ? (
            <p className="px-6 py-8 text-sm text-gray-500 text-center">Loading...</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-800">
                  <th className="text-left px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Title</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 hidden md:table-cell">Category</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Status</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 hidden sm:table-cell">Date</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {blogs.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                      No posts yet.{" "}
                      <Link href="/admin/blogs/create" className="text-blue-500 hover:underline">
                        Create your first post
                      </Link>
                    </td>
                  </tr>
                )}
                {blogs.map((blog) => (
                  <tr key={blog.slug} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-900 dark:text-gray-100 truncate max-w-xs">{blog.title}</p>
                      <p className="text-xs text-gray-400 mt-0.5">/{blog.slug}</p>
                    </td>
                    <td className="px-4 py-4 text-gray-600 dark:text-gray-400 hidden md:table-cell">
                      {blog.category || "—"}
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full ${
                        blog.draft
                          ? "bg-yellow-100 dark:bg-yellow-950/30 text-yellow-700 dark:text-yellow-400"
                          : "bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400"
                      }`}>
                        {blog.draft ? <EyeOff size={10} /> : <Eye size={10} />}
                        {blog.draft ? "Draft" : "Published"}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-gray-500 text-xs hidden sm:table-cell">{blog.date}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-3">
                        {!blog.draft && (
                          <Link href={`/blog/${blog.slug}`} target="_blank" className="text-gray-400 hover:text-blue-500 transition-colors" title="View">
                            <Eye size={15} />
                          </Link>
                        )}
                        <Link href={`/admin/blogs/edit/${blog.slug}`} className="text-gray-400 hover:text-blue-500 transition-colors" title="Edit">
                          <Edit size={15} />
                        </Link>
                        <button onClick={() => handleDelete(blog.slug)} className="text-gray-400 hover:text-red-500 transition-colors" title="Delete">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
