import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const DOCS_DIR = path.join(process.cwd(), "content/docs");

export type DocMeta = {
  slug: string;
  title: string;
  description?: string;
  order: number;
};

export function getDocSlugs(): string[] {
  if (!fs.existsSync(DOCS_DIR)) return [];
  return fs
    .readdirSync(DOCS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""));
}

export function getDocBySlug(slug: string) {
  const filePath = path.join(DOCS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    title: (data.title as string) ?? slug,
    description: data.description as string | undefined,
    order: typeof data.order === "number" ? data.order : 999,
    content,
  };
}

export function getAllDocsMeta(): DocMeta[] {
  const list: DocMeta[] = [];
  for (const slug of getDocSlugs()) {
    const doc = getDocBySlug(slug);
    if (!doc) continue;
    list.push({
      slug: doc.slug,
      title: doc.title,
      description: doc.description,
      order: doc.order,
    });
  }
  return list.sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
}
