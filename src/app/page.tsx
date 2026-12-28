import BriefForm from "@/components/site/BriefForm";
import { faqData, Footer, heading, JsonLd, Questions } from "@/components/site/Chrome";
import { faqs, services, site } from "@/components/site/studio";
import { upwork, whatsapp } from "@/components/site/work";
import Bar from "@/components/themes/Bar";
import Reel from "@/components/themes/Reel";
import "@/components/themes/themes.css";

const data = [
  {
    "@type": "ProfessionalService", "@id": `${site.url}/#studio`, name: site.name, alternateName: site.formerly, url: site.url,
    description: site.summary, image: `${site.url}/og.jpg`, logo: `${site.url}/icon.svg`, areaServed: "Worldwide",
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
    <div className="theme">
      <JsonLd data={data} />
      <Bar />
      <main>
        <Reel />
        <section id="brief" className="scroll-mt-[var(--bar)] relative grid gap-12 bg-[#ffc845] px-[5vw] py-[12vh] text-[#0b2b45] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-[6vw]">
          <div>
            <h2 className={heading}>Tell us what you need</h2>
            <p className="mt-6 max-w-[26em] text-xl">Send the product and how many designs you have in mind. You get a plan and a quote back.</p>
            <p className="mt-4 text-xl">Prefer to chat? <a href={whatsapp} className="font-bold underline">Message us on WhatsApp</a>.</p>
          </div>
          <BriefForm />
        </section>
        <section id="questions" className="scroll-mt-[var(--bar)] relative grid gap-10 bg-white px-[5vw] py-[12vh] text-black lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-[6vw]">
          <h2 className={heading}>Before you ask</h2>
          <Questions items={faqs} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
