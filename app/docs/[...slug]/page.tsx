import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DocsLayout } from "@/components/docs/DocsLayout";
import { MDXContent } from "@/components/docs/MDXContent";
import { SEOHead } from "@/components/seo/SEOHead";
import { getDocBySlug, getLocalDocSlugs } from "@/lib/github/sync";
import { extractTOC, getReadingTime } from "@/lib/mdx/processor";
import { generateSEOMetadata, generateBreadcrumbSchema } from "@/lib/seo/metadata";

interface Props {
  params: Promise<{ slug: string[] }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) return {};
  return generateSEOMetadata({
    title: doc.title,
    description: doc.description,
    type: "article",
  });
}

export async function generateStaticParams() {
  const slugs = getLocalDocSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const doc = getDocBySlug(slug);
  if (!doc) notFound();

  const toc = extractTOC(doc.content);
  const readingTime = getReadingTime(doc.content);

  const breadcrumbs = [
    { label: "Docs", href: "/docs" },
    ...slug.slice(0, -1).map((s, i) => ({
      label: s.replace(/-/g, " "),
      href: `/docs/${slug.slice(0, i + 1).join("/")}`,
    })),
    { label: doc.title },
  ];

  const breadcrumbSchema = generateBreadcrumbSchema(
    breadcrumbs
      .filter((b) => b.href)
      .map((b) => ({ name: b.label, href: b.href! }))
  );

  return (
    <>
      <SEOHead schema={breadcrumbSchema} />
      <DocsLayout toc={toc}>
        <div className="max-w-3xl">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-4 mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {doc.title}
            </h1>
            {doc.description && (
              <p className="mt-3 text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                {doc.description}
              </p>
            )}
            <p className="mt-2 text-sm text-gray-400">{readingTime}</p>
          </div>
          <MDXContent source={doc.content} />
        </div>
      </DocsLayout>
    </>
  );
}
