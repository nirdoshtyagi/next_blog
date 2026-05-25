"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { RichEditor } from "./RichEditor";
import { Save, Eye, EyeOff, ArrowLeft, AlertCircle } from "lucide-react";
import Link from "next/link";

interface BlogEditorProps {
  mode: "create" | "edit";
  defaultAuthor: string;
  initialData?: Record<string, string>;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");
}

export function BlogEditor({ mode, defaultAuthor, initialData }: BlogEditorProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [autoSaved, setAutoSaved] = useState(false);

  const [form, setForm] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    slug: initialData?.slug || "",
    author: initialData?.author || defaultAuthor,
    category: initialData?.category || "General",
    tags: initialData?.tags || "",
    image: initialData?.image || "",
    canonical: initialData?.canonical || "",
    draft: initialData?.draft === "false" ? false : true,
    content: initialData?.content || `# Getting Started\n\nWrite your content here...`,
  });

  // Auto-generate slug from title
  useEffect(() => {
    if (mode === "create" && form.title && !initialData?.slug) {
      setForm((f) => ({ ...f, slug: slugify(form.title) }));
    }
  }, [form.title, mode, initialData?.slug]);

  // Auto-save draft every 30s
  const autoSave = useCallback(async () => {
    if (mode === "edit" && (initialData?.slug || form.slug)) {
      await fetch(`/api/blogs/${initialData?.slug || form.slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, draft: true }),
      });
      setAutoSaved(true);
      setTimeout(() => setAutoSaved(false), 3000);
    }
  }, [form, mode, initialData]);

  useEffect(() => {
    const interval = setInterval(autoSave, 30000);
    return () => clearInterval(interval);
  }, [autoSave]);

  const update = (key: string, value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent, forceDraft?: boolean) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      ...form,
      draft: forceDraft !== undefined ? forceDraft : form.draft,
      tags: form.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    try {
      const url =
        mode === "edit" ? `/api/blogs/${initialData?.slug || form.slug}` : "/api/blogs";
      const method = mode === "edit" ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save");
      }

      router.push("/admin/blogs");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl">
      <div className="mb-6 flex items-center gap-4">
        <Link
          href="/admin/blogs"
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
        >
          <ArrowLeft size={14} /> Back
        </Link>
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          {mode === "create" ? "New Post" : "Edit Post"}
        </h1>
        {autoSaved && (
          <span className="text-xs text-green-500 ml-auto">Auto-saved</span>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 px-3 py-2.5 mb-4 rounded-lg bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400 text-sm">
          <AlertCircle size={15} /> {error}
        </div>
      )}

      <form onSubmit={(e) => handleSubmit(e)} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left column */}
          <div className="space-y-5">
            <Field label="Title *">
              <input
                type="text"
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                required
                placeholder="Post title"
                className={inputCls}
              />
            </Field>

            <Field label="Description *">
              <textarea
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                required
                rows={2}
                placeholder="Brief description for SEO"
                className={`${inputCls} resize-none`}
              />
            </Field>

            <Field label="Slug">
              <input
                type="text"
                value={form.slug}
                onChange={(e) => update("slug", slugify(e.target.value))}
                placeholder="url-friendly-slug"
                className={inputCls}
              />
            </Field>

            <Field label="Author">
              <input
                type="text"
                value={form.author}
                onChange={(e) => update("author", e.target.value)}
                className={inputCls}
              />
            </Field>
          </div>

          {/* Right column */}
          <div className="space-y-5">
            <Field label="Category">
              <input
                type="text"
                value={form.category}
                onChange={(e) => update("category", e.target.value)}
                placeholder="e.g. Tutorials"
                className={inputCls}
              />
            </Field>

            <Field label="Tags (comma-separated)">
              <input
                type="text"
                value={form.tags}
                onChange={(e) => update("tags", e.target.value)}
                placeholder="next.js, react, typescript"
                className={inputCls}
              />
            </Field>

            <Field label="Featured Image URL">
              <input
                type="url"
                value={form.image}
                onChange={(e) => update("image", e.target.value)}
                placeholder="https://..."
                className={inputCls}
              />
            </Field>

            <Field label="Canonical URL">
              <input
                type="url"
                value={form.canonical}
                onChange={(e) => update("canonical", e.target.value)}
                placeholder="https://..."
                className={inputCls}
              />
            </Field>
          </div>
        </div>

        {/* MDX Editor */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Content (MDX)
          </label>
          <RichEditor
            value={form.content}
            onChange={(v) => update("content", v)}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            <Save size={14} />
            {saving ? "Saving..." : form.draft ? "Save Draft" : "Publish"}
          </button>

          <button
            type="button"
            onClick={(e) => {
              const syntheticEvent = e as unknown as React.FormEvent;
              handleSubmit(syntheticEvent, !form.draft);
            }}
            disabled={saving}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 disabled:opacity-50 transition-colors"
          >
            {form.draft ? (
              <>
                <Eye size={14} /> Publish Now
              </>
            ) : (
              <>
                <EyeOff size={14} /> Unpublish
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputCls =
  "w-full px-3 py-2.5 text-sm rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition placeholder-gray-400";
