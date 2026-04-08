import Link from "next/link";

import { CopyButton } from "@/components/copy-button";
import { Button } from "@/components/ui/button";
import { GITHUB_REPO, INSTALL_COMMAND } from "@/lib/site";
import { GithubMark } from "@/components/icons/github-mark";
import { ArrowRight, BookOpen, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <section className="relative flex flex-1 flex-col items-center justify-center px-4 pb-24 pt-16 md:pb-32 md:pt-20">
        <div
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.12),transparent)]"
          aria-hidden
        />
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <div className="mb-6 flex size-16 items-center justify-center rounded-2xl border border-border bg-card text-4xl shadow-sm">
            <span aria-hidden>🌲</span>
          </div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            maplepreneur / arbora
          </p>
          <h1 className="mb-4 text-balance text-4xl font-semibold tracking-tight text-foreground md:text-5xl md:leading-[1.1]">
            Parallel worktrees for AI agents
          </h1>
          <p className="mb-10 max-w-md text-pretty text-[15px] leading-relaxed text-muted-foreground md:text-base">
            Arbora is a CLI for spinning up safe, isolated git worktrees so multiple agents (or
            humans) can ship in parallel—without stepping on the same working tree.
          </p>

          <div className="w-full max-w-xl space-y-3">
            <p className="text-left text-xs font-medium text-muted-foreground">Install</p>
            <div className="flex flex-col gap-2 rounded-xl border border-border bg-card/80 p-4 shadow-sm backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <code className="block break-all text-left font-mono text-[13px] leading-relaxed text-foreground sm:pr-2">
                {INSTALL_COMMAND}
              </code>
              <CopyButton text={INSTALL_COMMAND} className="w-full sm:w-auto" />
            </div>
            <p className="text-left text-xs text-muted-foreground">
              If the script path differs in your fork, replace it with the URL from your{" "}
              <a
                href={GITHUB_REPO}
                className="text-primary underline underline-offset-2 hover:text-primary/80"
              >
                GitHub repository
              </a>
              .
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button asChild size="lg" className="gap-2 rounded-full px-6">
              <Link href="/docs/getting-started">
                <BookOpen className="size-4" />
                Read the docs
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="gap-2 rounded-full px-6" asChild>
              <a href={GITHUB_REPO} target="_blank" rel="noopener noreferrer">
                <GithubMark className="size-4" />
                View on GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/30 px-4 py-16 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-3 md:gap-8">
          <div className="rounded-xl border border-border bg-background p-6 shadow-sm">
            <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Sparkles className="size-4" />
            </div>
            <h2 className="mb-2 text-sm font-semibold tracking-tight">Built for agents</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Give each agent its own branch and worktree so experiments stay separate until you
              merge deliberately.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background p-6 shadow-sm">
            <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <ArrowRight className="size-4" />
            </div>
            <h2 className="mb-2 text-sm font-semibold tracking-tight">Same repo, zero thrash</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Stop shared dirty trees and surprise overwrites when several automations touch the
              same clone.
            </p>
          </div>
          <div className="rounded-xl border border-border bg-background p-6 shadow-sm">
            <div className="mb-3 flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <BookOpen className="size-4" />
            </div>
            <h2 className="mb-2 text-sm font-semibold tracking-tight">Docs that stay fast</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Markdown docs with search and clear examples—modeled after the calm Mintlify reading
              experience.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
