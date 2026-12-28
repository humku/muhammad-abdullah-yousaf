import Paw from "@/components/show/Paw";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { button, faqData, Footer, Header, heading, JsonLd, Questions } from "@/components/site/Chrome";
import { services, site } from "@/components/site/studio";
import { listings, ranges, src } from "@/components/site/work";
import "@/components/show/show.css";
import "@/components/themes/themes.css";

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
    <div className="show">
      <Paw />
      <JsonLd data={[
        { "@type": "Service", "@id": `${url}#service`, name: s.name, serviceType: s.title, description: s.answer, url, provider: { "@id": `${site.url}/#studio` }, audience: { "@type": "BusinessAudience", audienceType: "Amazon and e-commerce brands" } },
        { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: site.name, item: site.url }, { "@type": "ListItem", position: 2, name: s.name, item: url }] },
        faqData(s.faqs),
      ]} />
      <Header />
      <main>
        <section className="grid gap-7 bg-[#ffc845] px-[4vw] py-[12vh] text-[#0b2b45]">
          <h1 className={`${heading} max-w-[14em]`}>{s.h1}</h1>
          <p className="lead">{s.answer}</p>
          <a href="/#brief" className={button}>Start a project</a>
        </section>
        <section className="bg-white px-[4vw] py-[10vh] text-black">
          <h2 className={heading}>{s.shotsTitle}</h2>
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {s.shots.map((id) => <img key={id} src={src(id)} alt={alts.get(id) ?? s.name} width={1200} height={1200} loading="lazy" className="aspect-square w-full bg-neutral-100 object-contain" />)}
          </div>
        </section>
        <section className="bg-[#1f1a17] px-[4vw] py-[10vh] text-[#f6e7d2]">
          <h2 className={heading}>What you get</h2>
          <ul className="mt-10 grid list-none gap-10 md:grid-cols-3">{s.gets.map((g) => <li key={g.title}><h3 className="text-[26px] font-extrabold leading-tight tracking-tight">{g.title}</h3><p className="mt-2 max-w-[24em] text-lg">{g.text}</p></li>)}</ul>
        </section>
        <section className="grid gap-10 bg-white px-[4vw] py-[10vh] text-black lg:grid-cols-2 lg:gap-[6vw]"><h2 className={heading}>Questions about this service</h2><Questions items={s.faqs} /></section>
        <section className="grid gap-7 bg-[#ffc845] px-[4vw] py-[12vh] text-[#0b2b45]">
          <h2 className={heading}>Tell us what you sell</h2>
          <p className="lead">Send the product and how many designs you have in mind. You get a plan and a quote back.</p>
          <a href="/#brief" className={button}>Start a project</a>
          <p className="flex flex-wrap gap-x-6 text-lg">Also see: {services.filter((o) => o !== s).map((o) => <a key={o.slug} href={`/services/${o.slug}`} className="font-bold underline">{o.name}</a>)}</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
