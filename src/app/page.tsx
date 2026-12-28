import Landing from "@/components/cat/CatPage";
import { faqData } from "@/components/site/Chrome";
import { faqs, services, site } from "@/components/site/studio";
import { upwork } from "@/components/site/work";
import { Frame } from "./frame";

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
    <Frame data={data} home>
      {/* Discord builds its own card, with ten pictures and buttons, from this file. Other apps use the cover picture. */}
      <link rel="discord:component-embed" type="application/json" href={`${site.url}/share/discord.json`} />
      <Landing />
    </Frame>
  );
}
