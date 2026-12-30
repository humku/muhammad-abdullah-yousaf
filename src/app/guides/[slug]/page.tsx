import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Guide from "@/components/show/Guide";
import { guides, guideUrl } from "@/components/show/guides";
import { faqData } from "@/components/site/Chrome";
import { founder, site, studio } from "@/components/site/studio";
import { about, Frame, trail } from "../../frame";

type Props = { params: { slug: string } };
const find = (slug: string) => guides.find((g) => g.slug === slug);

export const dynamicParams = false;
export const generateStaticParams = () => guides.map(({ slug }) => ({ slug }));
export function generateMetadata({ params }: Props): Metadata {
  const g = find(params.slug);
  return g ? about(guideUrl(g), g.title, g.description) : {};
}
export default function Page({ params }: Props) {
  const g = find(params.slug);
  if (!g) notFound();
  const article = { "@type": "Article", headline: g.title, description: g.description, url: site.url + guideUrl(g), datePublished: g.date, author: { "@id": founder["@id"] }, publisher: { "@id": studio["@id"] }, image: g.jobs.flatMap((j) => j.pics.map((p) => `${site.url}/t/w/${p.k}.webp`)) };
  return <Frame paper={g.paper} data={[article, founder, studio, trail(["Guides", "/guides"], [g.title, guideUrl(g)]), faqData(g.faqs)]}><Guide slug={g.slug} /></Frame>;
}
