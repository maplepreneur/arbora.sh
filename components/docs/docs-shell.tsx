"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { DocMeta } from "@/lib/docs";

import { DocsSearch } from "./docs-search";

export function DocsShell({ docs, children }: { docs: DocMeta[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const activeSlug = pathname?.split("/docs/")[1]?.split("/")[0];
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] flex-1 flex-col md:flex-row">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3 md:hidden">
        <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="icon" aria-label="Open navigation menu">
              <Menu className="size-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="h-[calc(100dvh-2rem)] max-h-[calc(100dvh-2rem)] w-[min(100%,280px)] gap-0 border-0 p-0 !left-4 !top-4 !translate-x-0 !translate-y-0">
            <DialogHeader className="border-b border-border px-4 py-3 text-left">
              <DialogTitle className="text-base">Documentation</DialogTitle>
            </DialogHeader>
            <ScrollArea className="flex-1">
              <nav className="flex flex-col gap-0.5 p-3" aria-label="Documentation">
                {docs.map((doc) => {
                  const active = doc.slug === activeSlug;
                  return (
                    <Link
                      key={doc.slug}
                      href={`/docs/${doc.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className={
                        active
                          ? "rounded-md bg-primary/10 px-3 py-2 text-sm font-medium text-primary"
                          : "rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      }
                    >
                      {doc.title}
                    </Link>
                  );
                })}
              </nav>
            </ScrollArea>
          </DialogContent>
        </Dialog>
        <div className="min-w-0 flex-1">
          <DocsSearch docs={docs} />
        </div>
      </div>

      <aside className="hidden w-60 shrink-0 flex-col border-border md:flex md:border-r">
        <div className="border-b border-border p-3">
          <DocsSearch docs={docs} />
        </div>
        <Separator className="hidden md:block" />
        <div className="min-h-0 flex-1">
          <div className="flex h-full flex-col py-2">
            <div className="px-4 py-2">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Guides
              </p>
            </div>
            <ScrollArea className="flex-1">
              <nav className="flex flex-col gap-0.5 px-2 pb-4" aria-label="Documentation">
                {docs.map((doc) => {
                  const active = doc.slug === activeSlug;
                  return (
                    <Link
                      key={doc.slug}
                      href={`/docs/${doc.slug}`}
                      className={
                        active
                          ? "rounded-md bg-primary/10 px-3 py-2 text-sm font-medium text-primary"
                          : "rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      }
                    >
                      {doc.title}
                    </Link>
                  );
                })}
              </nav>
            </ScrollArea>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
