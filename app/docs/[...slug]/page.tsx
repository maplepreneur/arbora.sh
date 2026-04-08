import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DocBody } from "@/components/docs/doc-body";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getAllDocsMeta, getDocBySlug, getDocSlugs } from "@/lib/docs";
import { SITE_GITHUB_REPO } from "@/lib/site";
import { Pencil } from "lucide-react";

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return getDocSlugs().map((slug) => ({ slug: [slug] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const key = slug?.[0];
  if (!key) return { title: "Documentation" };
  const doc = getDocBySlug(key);
  if (!doc) return { title: "Not found" };
  return {
    title: doc.title,
    description: doc.description,
  };
}

export default async function DocPage({ params }: Props) {
  const { slug } = await params;
  const key = slug?.[0];
  if (!key) notFound();

  const doc = getDocBySlug(key);
  if (!doc) notFound();

  const all = getAllDocsMeta();
  const idx = all.findIndex((d) => d.slug === doc.slug);
  const prev = idx > 0 ? all[idx - 1] : null;
  const next = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;

  const editBase = SITE_GITHUB_REPO.replace(/\/$/, "");
  const editUrl = `${editBase}/edit/main/content/docs/${doc.slug}.md`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 md:px-8 md:py-12">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-1 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Documentation
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground">{doc.title}</h1>
          {doc.description ? (
            <p className="mt-2 text-[15px] text-muted-foreground">{doc.description}</p>
          ) : null}
        </div>
        <Button variant="outline" size="sm" className="shrink-0 gap-1.5" asChild>
          <a href={editUrl} target="_blank" rel="noopener noreferrer">
            <Pencil className="size-3.5" />
            Edit on GitHub
          </a>
        </Button>
      </div>

      <article>
        <DocBody content={doc.content} />
      </article>

      <Separator className="my-12" />

      <nav className="flex flex-col gap-4 sm:flex-row sm:justify-between" aria-label="Pagination">
        <div>
          {prev ? (
            <Button
              variant="ghost"
              className="h-auto flex-col items-start gap-0.5 px-0 hover:bg-transparent"
              asChild
            >
              <Link href={`/docs/${prev.slug}`}>
                <span className="text-xs text-muted-foreground">Previous</span>
                <span className="font-medium text-foreground">{prev.title}</span>
              </Link>
            </Button>
          ) : (
            <span />
          )}
        </div>
        <div className="text-right">
          {next ? (
            <Button
              variant="ghost"
              className="h-auto flex-col items-end gap-0.5 px-0 hover:bg-transparent"
              asChild
            >
              <Link href={`/docs/${next.slug}`}>
                <span className="text-xs text-muted-foreground">Next</span>
                <span className="font-medium text-foreground">{next.title}</span>
              </Link>
            </Button>
          ) : null}
        </div>
      </nav>
    </div>
  );
}
