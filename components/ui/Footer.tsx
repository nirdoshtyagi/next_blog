import Link from "next/link";
import { GitBranch } from "lucide-react";

const footerLinks = {
  Docs: [
    { label: "Getting Started", href: "/docs/get-started" },
    { label: "GitHub Actions", href: "/docs/actions" },
    { label: "Repositories", href: "/docs/repos" },
    { label: "Security", href: "/docs/security" },
  ],
  Blog: [
    { label: "Latest Posts", href: "/blog" },
    { label: "Tutorials", href: "/blog?category=tutorials" },
    { label: "Changelog", href: "/changelog" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-semibold text-gray-900 dark:text-white mb-4">
              <div className="flex items-center justify-center w-7 h-7 rounded bg-gray-900 dark:bg-white">
                <GitBranch size={14} className="text-white dark:text-gray-900" />
              </div>
              GitDocs
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Enterprise-grade documentation and blog platform built with Next.js.
            </p>
          </div>
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
                {section}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 pt-6 border-t border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} GitDocs Platform. All rights reserved.
          </p>
          <p className="text-sm text-gray-400">
            Built with{" "}
            <Link href="https://nextjs.org" className="hover:text-gray-600 dark:hover:text-gray-300 underline">
              Next.js
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
