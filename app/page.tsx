import Link from "next/link";
import { ArrowRight, BookOpen, FileText, GitBranch, Zap, Shield, Search } from "lucide-react";
import { Navbar } from "@/components/ui/Navbar";
import { Footer } from "@/components/ui/Footer";

const features = [
  {
    icon: BookOpen,
    title: "GitHub Docs Style",
    desc: "Beautiful documentation UI inspired by docs.github.com with nested sidebar navigation.",
  },
  {
    icon: FileText,
    title: "MDX Blog Engine",
    desc: "Write rich content with MDX, code highlighting, alerts, tables, and diagrams.",
  },
  {
    icon: GitBranch,
    title: "Git-Based Content",
    desc: "Content lives in your repository. Full version control, diffs, and history.",
  },
  {
    icon: Search,
    title: "Unified Search",
    desc: "Fuse.js powered search across both documentation and blog posts instantly.",
  },
  {
    icon: Shield,
    title: "Admin Dashboard",
    desc: "Secure admin panel with role-based access, MDX editor, and draft management.",
  },
  {
    icon: Zap,
    title: "Enterprise SEO",
    desc: "Built-in JSON-LD, Open Graph, sitemaps, canonical URLs, and schema markup.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-gray-200 dark:border-gray-800 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full text-xs font-medium bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800">
              <Zap size={12} /> Enterprise Documentation Platform
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-gray-900 dark:text-white mb-6 leading-tight">
              Documentation &amp;{" "}
              <span className="text-blue-600 dark:text-blue-400">Blog Platform</span>
              <br />for Your Team
            </h1>
            <p className="max-w-2xl mx-auto text-xl text-gray-600 dark:text-gray-400 mb-10 leading-relaxed">
              GitHub Docs inspired documentation engine combined with a full MDX blog system,
              admin dashboard, and enterprise SEO — built on Next.js App Router.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-100 transition-colors"
              >
                Browse Docs <ArrowRight size={16} />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                Read Blog
              </Link>
              <Link
                href="/admin/dashboard"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
              >
                Admin Panel <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Everything you need
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
              A complete platform for technical documentation and content publishing,
              ready for production.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-6 rounded-xl border border-gray-200 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 mb-4">
                  <Icon size={20} />
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="border-t border-gray-200 dark:border-gray-800 py-20 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to get started?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Set up your MongoDB connection and GitHub token, then deploy to Vercel.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/docs"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:opacity-90 transition-opacity"
              >
                Read the Docs <ArrowRight size={16} />
              </Link>
              <Link
                href="/admin/login"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-800 transition-colors"
              >
                Admin Login
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
