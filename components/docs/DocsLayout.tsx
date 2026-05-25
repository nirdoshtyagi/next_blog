import { DocsSidebar } from "./DocsSidebar";
import { TOC } from "@/components/ui/TOC";
import { ReadingProgress } from "@/components/ui/ReadingProgress";
import { buildDocsSidebar } from "@/lib/github/sync";
import type { TOCItem } from "@/types";

interface DocsLayoutProps {
  children: React.ReactNode;
  toc?: TOCItem[];
  showTOC?: boolean;
}

export async function DocsLayout({ children, toc = [], showTOC = true }: DocsLayoutProps) {
  const sections = buildDocsSidebar();

  return (
    <>
      <ReadingProgress />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8 py-8">
          {/* Left sidebar */}
          <aside className="hidden lg:block w-60 shrink-0">
            <div className="sticky top-20 overflow-y-auto max-h-[calc(100vh-5rem)]">
              <DocsSidebar sections={sections} />
            </div>
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">{children}</main>

          {/* Right TOC */}
          {showTOC && toc.length > 0 && (
            <aside className="hidden xl:block w-52 shrink-0">
              <TOC items={toc} />
            </aside>
          )}
        </div>
      </div>
    </>
  );
}
