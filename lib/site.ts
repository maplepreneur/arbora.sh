export const GITHUB_REPO = "https://github.com/maplepreneur/arbora";

/** Repo that hosts this Next.js site (for “Edit” links on doc pages). Override with NEXT_PUBLIC_SITE_GITHUB_REPO. */
export const SITE_GITHUB_REPO =
  process.env.NEXT_PUBLIC_SITE_GITHUB_REPO ?? "https://github.com/maplepreneur/arbora.sh";

/** Adjust if your install path differs; see Documentation → Installation. */
export const INSTALL_COMMAND =
  "curl -fsSL https://raw.githubusercontent.com/maplepreneur/arbora/main/install.sh | sh";
