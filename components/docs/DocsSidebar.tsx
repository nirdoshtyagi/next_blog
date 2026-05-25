"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { SidebarSection } from "@/types";

function SidebarLink({ href, title }: { href: string; title: string }) {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "block px-3 py-1.5 text-sm rounded-md transition-colors",
        isActive
          ? "bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-400 font-medium"
          : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800"
      )}
    >
      {title}
    </Link>
  );
}

function SidebarSection({
  section,
}: {
  section: SidebarSection;
}) {
  const pathname = usePathname();
  const isAnyActive = section.items.some((item) => pathname === item.href);
  const [open, setOpen] = useState(isAnyActive);

  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
      >
        {section.title}
        {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
      </button>
      {open && (
        <div className="space-y-0.5 mt-1 ml-1">
          {section.items.map((item) => (
            <SidebarLink key={item.href} href={item.href} title={item.title} />
          ))}
        </div>
      )}
    </div>
  );
}

interface DocsSidebarProps {
  sections: SidebarSection[];
  className?: string;
}

export function DocsSidebar({ sections, className }: DocsSidebarProps) {
  return (
    <nav className={cn("space-y-4", className)}>
      {sections.length === 0 && (
        <div className="px-3 py-4 text-sm text-gray-500">
          No documentation available yet.{" "}
          <Link href="/api/github-sync" className="text-blue-500 hover:underline">
            Sync docs
          </Link>
        </div>
      )}
      {sections.map((section) => (
        <SidebarSection key={section.title} section={section} />
      ))}
    </nav>
  );
}
