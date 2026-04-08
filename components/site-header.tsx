import Link from "next/link";

import { GithubMark } from "@/components/icons/github-mark";
import { Button } from "@/components/ui/button";
import { GITHUB_REPO } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 md:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-medium tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          <span className="text-lg leading-none" aria-hidden>
            🌲
          </span>
          <span>Arbora</span>
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/docs/getting-started">Documentation</Link>
          </Button>
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex" asChild>
            <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer">
              <GithubMark className="size-4" />
              GitHub
            </a>
          </Button>
          <Button size="sm" className="sm:hidden" asChild>
            <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <GithubMark className="size-4" />
            </a>
          </Button>
        </nav>
      </div>
    </header>
  );
}
