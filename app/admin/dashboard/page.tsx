import { auth } from "@/lib/auth/auth";
import { redirect } from "next/navigation";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { getAllBlogs } from "@/lib/mdx/blogFiles";
import Link from "next/link";
import { FileText, Plus, Eye, Edit, RefreshCw } from "lucide-react";

export default async function DashboardPage() {
  const session = await auth();
  if (!session) redirect("/admin/login");

  const allPosts = getAllBlogs(true);
  const published = allPosts.filter((p) => !p.draft);
  const drafts = allPosts.filter((p) => p.draft);
  const recent = allPosts.slice(0, 6);

  const statCards = [
    { label: "Total Posts", value: allPosts.length, icon: FileText },
    { label: "Published", value: published.length, icon: Eye },
    { label: "Drafts", value: drafts.length, icon: Edit },
  ];

  return (
    <AdminLayout>
      <div className="max-w-5xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Welcome back, {session.user?.name}
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/admin/sync"
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <RefreshCw size={14} /> Sync Docs
            </Link>
            <Link
              href="/admin/blogs/create"
              className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              <Plus size={14} /> New Post
            </Link>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {statCards.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="p-5 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-gray-500 dark:text-gray-400">{label}</span>
                <Icon size={16} className="text-gray-400" />
              </div>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900 dark:text-white">Recent Posts</h2>
            <Link href="/admin/blogs" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
              View all
            </Link>
          </div>
          <div className="divide-y divide-gray-100 dark:divide-gray-800">
            {recent.length === 0 && (
              <p className="px-6 py-8 text-sm text-gray-500 text-center">
                No posts yet.{" "}
                <Link href="/admin/blogs/create" className="text-blue-500 hover:underline">
                  Create your first post
                </Link>
              </p>
            )}
            {recent.map((post) => (
              <div key={post.slug} className="px-6 py-4 flex items-center justify-between">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                    {post.title}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{post.date}</p>
                </div>
                <div className="flex items-center gap-3 ml-4">
                  <span
                    className={`px-2 py-0.5 text-xs rounded-full ${
                      post.draft
                        ? "bg-yellow-100 dark:bg-yellow-950/30 text-yellow-700 dark:text-yellow-400"
                        : "bg-green-100 dark:bg-green-950/30 text-green-700 dark:text-green-400"
                    }`}
                  >
                    {post.draft ? "Draft" : "Published"}
                  </span>
                  <Link
                    href={`/admin/blogs/edit/${post.slug}`}
                    className="text-xs text-blue-500 hover:underline"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
