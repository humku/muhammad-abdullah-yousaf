import { faqs, services, site } from "@/components/site/studio";

export const dynamic = "force-static";

export function GET() {
  const text = [
    `# ${site.name}`, `> ${site.summary}`, `Formerly ${site.formerly}.`,
    "## Services", ...services.map((s) => `- [${s.name}](${site.url}/services/${s.slug}): ${s.answer}`),
    "## Questions", ...faqs.map((f) => `### ${f.q}\n${f.a}`),
    "## Contact", `- [Send a brief](${site.url}/#brief)`,
  ].join("\n\n");
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
