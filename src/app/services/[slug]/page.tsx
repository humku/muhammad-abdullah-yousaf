import Bar from "@/components/show/Bar";
import Close from "@/components/show/Close";
import { Hello } from "@/components/cat/Kitty";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { button, faqData, Footer, heading, JsonLd, Questions } from "@/components/site/Chrome";
import { services, site } from "@/components/site/studio";
import { listings, ranges, src } from "@/components/site/work";
import { about, Frame } from "../../frame";

type Props = { params: { slug: string } };
const find = (slug: string) => services.find((s) => s.slug === slug);
const alts = new Map([...ranges, ...listings].flatMap((g) => g.shots.map((s) => [s.id, s.alt] as const)));

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export function generateMetadata({ params }: Props): Metadata {
  const s = find(params.slug);
  if (!s) return {};
  const url = `/services/${s.slug}`;
  return {
    title: s.title, description: s.description, alternates: { canonical: url },
    openGraph: { title: s.title, description: s.description, url, type: "website", siteName: site.name, images: [{ url: "/share/cover.jpg", width: 1200, height: 630 }] },
  };
}

export default function ServicePage({ params }: Props) {
  const s = find(params.slug);
  if (!s) notFound();
  const url = `${site.url}/services/${s.slug}`;
  return (
    <Frame paper="start" data={[
        { "@type": "Service", "@id": `${url}#service`, name: s.name, serviceType: s.title, description: s.answer, url, provider: { "@id": `${site.url}/#studio` }, audience: { "@type": "BusinessAudience", audienceType: "Amazon and e-commerce brands" } },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: site.name, item: site.url }, { "@type": "ListItem", position: 2, name: s.name, item: url }] },
        faqData(s.faqs),
      ]}>
      <Bar />
      <main><div className="awning" aria-hidden="true" />
        <section data-bar="#fff3bf #3d2a00" className="grid justify-items-start gap-6 bg-[#fff3bf] px-[4vw] py-[calc(60px+7vh)] text-[#3d2a00]">
          <Hello say="Ask away. I have nine lives." />
          <h1 className={`${heading} max-w-[14em]`}>{s.h1}</h1>
          <p className="lead">{s.answer}</p>
          <a href="/start" className={button}>Start a project</a>
        </section>
        <section data-bar="#ffffff #101114" className="bg-white px-[4vw] py-[10vh] text-[#1b1420]">
          <h2 className={heading}>{s.shotsTitle}</h2>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {s.shots.map((id) => <img key={id} src={src(id)} alt={alts.get(id) ?? s.name} width={1200} height={1200} loading="lazy" className="soft aspect-square w-full bg-neutral-100 object-contain" />)}
          </div>
        </section>
        <section data-bar="#cbb7ff #24124f" className="bg-[#cbb7ff] px-[4vw] py-[10vh] text-[#24124f]">
          <h2 className={heading}>What you get</h2>
          <ul className="mt-10 grid list-none gap-10 md:grid-cols-3">{s.gets.map((g) => <li key={g.title}><h3 className="text-[26px] font-extrabold leading-tight tracking-tight">{g.title}</h3><p className="mt-2 max-w-[24em] text-lg">{g.text}</p></li>)}</ul>
        </section>
        <section data-bar="#ffffff #101114" className="grid gap-10 bg-white px-[4vw] py-[10vh] text-[#1b1420] lg:grid-cols-2 lg:gap-[6vw]"><h2 className={heading}>Questions about this service</h2><div className="ask-list"><Questions items={s.faqs} /><p className="mt-6 flex flex-wrap gap-x-6 text-lg">Also see: {services.filter((o) => o !== s).map((o) => <a key={o.slug} href={`/services/${o.slug}`} className="font-bold underline">{o.name}</a>)}</p></div></section>
        <Close />
      </main>
    </Frame>
  );
}
