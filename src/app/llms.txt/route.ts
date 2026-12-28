import { all, menu, pageOf } from "@/components/show/nav";
import { faqs, services, site } from "@/components/site/studio";

export const dynamic = "force-static";

export function GET() {
  const text = [
    `# ${site.name}`, `> ${site.summary}`,
    "## Services", ...services.map((s) => `- [${s.name}](${site.url}/services/${s.slug}): ${s.answer}`),
    "## Work", ...menu.map(([name, href]) => `- [${name}](${site.url}${href})`),
    "## Products", ...all.map((w) => `- [${w.name}](${site.url}${pageOf(w)}): ${w.line}`),
    "## Questions", ...faqs.map((f) => `### ${f.q}\n${f.a}`),
    "## Contact", `- [Send a brief](${site.url}/start)`,
  ].join("\n\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
