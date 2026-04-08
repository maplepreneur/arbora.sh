import { DocsShell } from "@/components/docs/docs-shell";
import { getAllDocsMeta } from "@/lib/docs";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  const docs = getAllDocsMeta();
  return <DocsShell docs={docs}>{children}</DocsShell>;
}
