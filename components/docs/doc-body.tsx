import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { cn } from "@/lib/utils";

export function DocBody({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ className, ...props }) => (
          <h1
            className={cn(
              "mb-2 scroll-mt-24 text-3xl font-semibold tracking-tight text-foreground",
              className,
            )}
            {...props}
          />
        ),
        h2: ({ className, ...props }) => (
          <h2
            className={cn(
              "mb-3 mt-10 scroll-mt-24 border-b border-border pb-2 text-xl font-semibold tracking-tight text-foreground first:mt-0",
              className,
            )}
            {...props}
          />
        ),
        h3: ({ className, ...props }) => (
          <h3
            className={cn(
              "mb-2 mt-8 scroll-mt-24 text-lg font-semibold tracking-tight text-foreground",
              className,
            )}
            {...props}
          />
        ),
        p: ({ className, ...props }) => (
          <p
            className={cn("mb-4 text-[15px] leading-7 text-muted-foreground", className)}
            {...props}
          />
        ),
        a: ({ className, href, ...props }) => (
          <a
            className={cn(
              "font-medium text-primary underline underline-offset-4 hover:text-primary/80",
              className,
            )}
            href={href}
            {...props}
          />
        ),
        ul: ({ className, ...props }) => (
          <ul
            className={cn(
              "mb-4 ml-6 list-disc space-y-2 text-[15px] text-muted-foreground",
              className,
            )}
            {...props}
          />
        ),
        ol: ({ className, ...props }) => (
          <ol
            className={cn(
              "mb-4 ml-6 list-decimal space-y-2 text-[15px] text-muted-foreground",
              className,
            )}
            {...props}
          />
        ),
        li: ({ className, ...props }) => <li className={cn("leading-7", className)} {...props} />,
        blockquote: ({ className, ...props }) => (
          <blockquote
            className={cn(
              "mb-4 border-l-2 border-primary/40 pl-4 text-[15px] italic text-muted-foreground",
              className,
            )}
            {...props}
          />
        ),
        hr: ({ className, ...props }) => (
          <hr className={cn("my-8 border-border", className)} {...props} />
        ),
        table: ({ className, ...props }) => (
          <div className="mb-4 overflow-x-auto rounded-lg border border-border">
            <table
              className={cn("w-full text-left text-sm text-muted-foreground", className)}
              {...props}
            />
          </div>
        ),
        thead: ({ className, ...props }) => (
          <thead className={cn("border-b border-border bg-muted/40", className)} {...props} />
        ),
        th: ({ className, ...props }) => (
          <th className={cn("px-4 py-2 font-medium text-foreground", className)} {...props} />
        ),
        td: ({ className, ...props }) => (
          <td className={cn("border-t border-border px-4 py-2", className)} {...props} />
        ),
        pre: ({ className, children, ...props }) => (
          <pre
            className={cn(
              "mb-4 overflow-x-auto rounded-xl border border-border bg-muted/40 p-4 text-[13px] leading-relaxed",
              className,
            )}
            {...props}
          >
            {children}
          </pre>
        ),
        code: ({ className, children, ...props }) => {
          const isBlock = Boolean(className?.includes("language-"));
          if (!isBlock) {
            return (
              <code
                className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground"
                {...props}
              >
                {children}
              </code>
            );
          }
          return (
            <code
              className={cn("block font-mono text-[13px] text-foreground", className)}
              {...props}
            >
              {children}
            </code>
          );
        },
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
