import { auth } from "@/lib/auth/auth";
import { redirect } from "next/navigation";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { BlogEditor } from "@/components/admin/BlogEditor";

export default async function CreateBlogPage() {
  const session = await auth();
  if (!session) redirect("/admin/login");

  return (
    <AdminLayout>
      <BlogEditor mode="create" defaultAuthor={session.user?.name || ""} />
    </AdminLayout>
  );
}
