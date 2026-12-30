import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { facts } from "@/components/show/facts";
import { all, pageOf, slug } from "@/components/show/nav";
import Product from "@/components/show/Product";
import { faqData } from "@/components/site/Chrome";
import { site } from "@/components/site/studio";
import { about, Frame, trail } from "../../frame";

type Props = { params: { slug: string } };
const find = (s: string) => all.find((w) => slug(w.name!) === s);

export const dynamicParams = false;
export const generateStaticParams = () => all.map((w) => ({ slug: slug(w.name!) }));
export function generateMetadata({ params }: Props): Metadata {
  const w = find(params.slug);
  return w ? about(pageOf(w), `${facts[w.id].one} designs and Amazon listing images`, `${w.line} ${w.shots.length} designs and a full Amazon listing set.`, { url: `/share/p/${w.id}.jpg`, width: 1200, height: 630 }) : {};
}
export default function Page({ params }: Props) {
  const w = find(params.slug);
  if (!w) notFound();
  const f = facts[w.id], url = site.url + pageOf(w);
  const service = { "@type": "Service", "@id": `${url}#service`, name: `${f.one} design`, serviceType: `${f.one} designs and Amazon listing images`, description: f.intro, url, image: `${site.url}/share/p/${w.id}.jpg`, provider: { "@id": `${site.url}/#studio` }, audience: { "@type": "BusinessAudience", audienceType: "Amazon and e-commerce brands" } };
  return <Frame paper="products" data={[service, trail(["Products", "/products"], [w.name!, pageOf(w)]), faqData(f.faqs)]}><Product id={w.id} /></Frame>;
}
