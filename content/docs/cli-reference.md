---
title: CLI reference
description: Command examples for Arbora; align with your released binary after install.
order: 4
---

The exact subcommands and flags ship with your **installed version** of Arbora. Use `arbora --help` and `arbora <cmd> --help` as the source of truth. Below are **illustrative** patterns common for worktree tooling.

## Global

```bash
arbora --version
arbora --help
```

## Create a worktree

```bash
# Create a new worktree and branch
arbora create my-feature --branch feat/my-feature

# Or from an existing branch
arbora create hotfix-12 --from origin/main
```

## List worktrees

```bash
arbora list
# Git equivalent (always available)
git worktree list
```

## Remove a worktree

```bash
arbora remove my-feature
# Often wraps:
git worktree remove ../path/to/my-feature
```

## Environment variables

Some builds support configuration via env vars, for example:

```bash
export ARBORA_ROOT=../my-repo-wt
arbora create ticket-4410
```

Check your repo’s `README` for supported variables.

## JSON / scripting

If your CLI supports machine-readable output, prefer it in agent scripts:

```bash
arbora list --json
```

If that flag does not exist yet, parse `git worktree list --porcelain` in the meantime.

## See also

- [Getting started](/docs/getting-started) — overview.
- [Concepts](/docs/concepts) — worktree mental model.
- [Installation](/docs/installation) — how to install.
