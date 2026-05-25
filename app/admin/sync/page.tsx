"use client";

import { useState } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { RefreshCw, Check, AlertCircle } from "lucide-react";

export default function SyncDocsPage() {
  const [syncing, setSyncing] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  const handleSync = async () => {
    setSyncing(true);
    setResult(null);
    try {
      const res = await fetch("/api/github-sync", { method: "POST" });
      const data = await res.json();
      setResult({ success: data.success, message: data.message || data.error });
    } catch {
      setResult({ success: false, message: "Network error" });
    } finally {
      setSyncing(false);
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Sync Docs</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Pull latest documentation from the GitHub Docs repository and cache locally.
        </p>

        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
          <h2 className="font-semibold text-gray-900 dark:text-white mb-4">GitHub Docs Sync</h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            This will fetch up to 50 markdown files from{" "}
            <code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-xs">
              github/docs
            </code>{" "}
            repository and store them in{" "}
            <code className="px-1 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-xs">
              content/github-docs/
            </code>
          </p>

          {result && (
            <div
              className={`flex items-center gap-2 px-3 py-2.5 mb-4 rounded-lg text-sm ${
                result.success
                  ? "bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400"
                  : "bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-400"
              }`}
            >
              {result.success ? <Check size={15} /> : <AlertCircle size={15} />}
              {result.message}
            </div>
          )}

          <button
            onClick={handleSync}
            disabled={syncing}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            <RefreshCw size={14} className={syncing ? "animate-spin" : ""} />
            {syncing ? "Syncing..." : "Start Sync"}
          </button>
        </div>
      </div>
    </AdminLayout>
  );
}
