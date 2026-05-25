import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { cn } from "@/lib/utils/cn";
import { CodeBlock } from "./CodeBlock";

const components = {
  pre: ({
    children,
    ...props
  }: React.HTMLAttributes<HTMLPreElement> & { children?: React.ReactNode }) => {
    const child = children as React.ReactElement<{
      className?: string;
      children?: string;
    }> | null;
    const lang =
      child?.props?.className?.replace("language-", "") ?? "text";
    return (
      <CodeBlock language={lang} {...(props as object)}>
        {child?.props?.children ?? ""}
      </CodeBlock>
    );
  },
  code: ({
    className,
    children,
    ...props
  }: React.HTMLAttributes<HTMLElement> & { children?: React.ReactNode }) => {
    if (className?.startsWith("language-")) {
      return (
        <code className={cn(className, "block")} {...props}>
          {children}
        </code>
      );
    }
    return (
      <code
        className="px-1.5 py-0.5 rounded text-sm bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 font-mono"
        {...props}
      >
        {children}
      </code>
    );
  },
  blockquote: ({
    children,
    ...props
  }: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="border-l-4 border-blue-500 pl-4 py-1 my-4 italic text-gray-600 dark:text-gray-400 bg-blue-50 dark:bg-blue-950/20 rounded-r"
      {...props}
    >
      {children}
    </blockquote>
  ),
  table: ({
    children,
    ...props
  }: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="overflow-x-auto my-6">
      <table className="min-w-full border-collapse text-sm" {...props}>
        {children}
      </table>
    </div>
  ),
  th: ({
    children,
    ...props
  }: React.ThHTMLAttributes<HTMLTableCellElement>) => (
    <th
      className="border border-gray-200 dark:border-gray-700 px-4 py-2 bg-gray-50 dark:bg-gray-800 text-left font-semibold"
      {...props}
    >
      {children}
    </th>
  ),
  td: ({
    children,
    ...props
  }: React.TdHTMLAttributes<HTMLTableCellElement>) => (
    <td className="border border-gray-200 dark:border-gray-700 px-4 py-2" {...props}>
      {children}
    </td>
  ),
  img: ({ src, alt, ...props }: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt || ""}
      className="rounded-lg shadow max-w-full my-4"
      loading="lazy"
      {...props}
    />
  ),
  a: ({
    href,
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const isExternal = href?.startsWith("http");
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="text-blue-600 dark:text-blue-400 hover:underline"
        {...props}
      >
        {children}
      </a>
    );
  },
  Alert: ({
    type = "info",
    children,
  }: {
    type?: "info" | "warning" | "error" | "success";
    children: React.ReactNode;
  }) => {
    const styles = {
      info: "bg-blue-50 border-blue-400 text-blue-800 dark:bg-blue-950/30 dark:text-blue-300",
      warning:
        "bg-yellow-50 border-yellow-400 text-yellow-800 dark:bg-yellow-950/30 dark:text-yellow-300",
      error:
        "bg-red-50 border-red-400 text-red-800 dark:bg-red-950/30 dark:text-red-300",
      success:
        "bg-green-50 border-green-400 text-green-800 dark:bg-green-950/30 dark:text-green-300",
    };
    return (
      <div className={`border-l-4 p-4 my-4 rounded-r ${styles[type]}`}>
        {children}
      </div>
    );
  },
};

interface MDXContentProps {
  source: string;
  className?: string;
}

export async function MDXContent({ source, className }: MDXContentProps) {
  return (
    <div
      className={cn(
        "prose prose-gray dark:prose-invert max-w-none",
        "prose-headings:scroll-mt-24 prose-a:text-blue-600",
        "prose-pre:p-0 prose-pre:bg-transparent",
        className
      )}
    >
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
            rehypePlugins: [
              rehypeSlug,
              rehypeHighlight,
              [rehypeAutolinkHeadings, { behavior: "wrap", properties: { className: ["anchor"] } }],
            ],
          },
        }}
      />
    </div>
  );
}
