import Paw from "@/components/show/Paw";
import { faqData, Footer, JsonLd, Questions } from "@/components/site/Chrome";
import { faqs, services, site } from "@/components/site/studio";
import { upwork } from "@/components/site/work";
import Show from "@/components/show/Show";
import "@/components/show/show.css";
import "@/components/themes/themes.css";

const data = [
  {
    "@type": "ProfessionalService", "@id": `${site.url}/#studio`, name: site.name, url: site.url,
    description: site.summary, image: `${site.url}/share/cover.jpg`, logo: `${site.url}/icon.svg`, areaServed: "Worldwide",
    founder: { "@id": `${site.url}/#founder` }, sameAs: upwork,
    knowsAbout: ["Amazon listing images", "Product design", "Print on demand design", "Product mockups", "AI image generation", "Consistent character design", "Children's book illustration", "Book formatting", "Midjourney"],
    hasOfferCatalog: {
      "@type": "OfferCatalog", name: "Services",
      itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", "@id": `${site.url}/services/${s.slug}#service`, name: s.name, url: `${site.url}/services/${s.slug}` } })),
    },
  },
  { "@type": "Person", "@id": `${site.url}/#founder`, name: site.founder, jobTitle: "Founder and designer", worksFor: { "@id": `${site.url}/#studio` }, sameAs: upwork },
  { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, publisher: { "@id": `${site.url}/#studio` } },
  faqData(faqs),
];

export default function Home() {
  return (
    <div className="show">
      <Paw />
      <JsonLd data={data} />
      <Show />
      <section id="questions" data-bar="#ffffff #101114" className="grid gap-10 bg-white px-[4vw] py-[12vh] text-[#101114] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-[6vw]">
        <h2 className="big lg">Before you ask</h2>
        <Questions items={faqs} />
      </section>
      <Footer />
    </div>
  );
}
