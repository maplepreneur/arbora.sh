"use client";

import { FileText, Search } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { DocMeta } from "@/lib/docs";

type SearchItem = DocMeta & { haystack: string };

function normalize(items: DocMeta[]): SearchItem[] {
  return items.map((d) => ({
    ...d,
    haystack: [d.title, d.description ?? "", d.slug.replace(/-/g, " ")].join(" ").toLowerCase(),
  }));
}

function score(query: string, item: SearchItem): number {
  const q = query.trim().toLowerCase();
  if (!q) return 0;
  if (item.title.toLowerCase() === q) return 100;
  if (item.slug === q.replace(/\s+/g, "-")) return 95;
  if (item.title.toLowerCase().includes(q)) return 80;
  if (item.haystack.includes(q)) return 50;
  const words = q.split(/\s+/).filter(Boolean);
  if (words.every((w) => item.haystack.includes(w))) return 40;
  return 0;
}

export function DocsSearch({ docs }: { docs: DocMeta[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const index = useMemo(() => normalize(docs), [docs]);

  const results = useMemo(() => {
    const q = query.trim();
    if (!q)
      return index.map((d) => ({ item: d, score: 1 })).sort((a, b) => a.item.order - b.item.order);
    return index
      .map((item) => ({ item, score: score(q, item) }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score || a.item.order - b.item.order);
  }, [index, query]);

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      setOpen((o) => !o);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onKeyDown]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  return (
    <>
      <Button
        type="button"
        variant="outline"
        className="relative h-9 w-full justify-start gap-2 rounded-lg border-dashed text-muted-foreground md:max-w-xs"
        onClick={() => setOpen(true)}
      >
        <Search className="size-4 shrink-0" />
        <span className="truncate text-left">Search documentation…</span>
        <kbd className="pointer-events-none ml-auto hidden h-5 select-none items-center gap-0.5 rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium sm:flex">
          ⌘K
        </kbd>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-lg">
          <DialogHeader className="sr-only">
            <DialogTitle>Search documentation</DialogTitle>
            <DialogDescription>Find a page by title or keyword.</DialogDescription>
          </DialogHeader>
          <div className="border-b border-border p-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                autoFocus
                placeholder="Search pages…"
                className="border-0 pl-9 shadow-none focus-visible:ring-0"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>
          <ScrollArea className="h-[min(50vh,320px)]">
            <ul className="p-2">
              {results.length === 0 ? (
                <li className="px-3 py-8 text-center text-sm text-muted-foreground">No results.</li>
              ) : (
                results.map(({ item }) => (
                  <li key={item.slug}>
                    <Link
                      href={`/docs/${item.slug}`}
                      onClick={() => setOpen(false)}
                      className="flex items-start gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors hover:bg-muted"
                    >
                      <FileText className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      <span>
                        <span className="block font-medium text-foreground">{item.title}</span>
                        {item.description ? (
                          <span className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                            {item.description}
                          </span>
                        ) : null}
                      </span>
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </ScrollArea>
          <p className="border-t border-border px-4 py-2 text-center text-[11px] text-muted-foreground">
            Tip: press <kbd className="rounded bg-muted px-1 font-mono">⌘K</kbd> or{" "}
            <kbd className="rounded bg-muted px-1 font-mono">Ctrl K</kbd> anytime
          </p>
        </DialogContent>
      </Dialog>
    </>
  );
}
