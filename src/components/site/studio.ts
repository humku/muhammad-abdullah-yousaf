import { upwork } from "./work";

/** Brand facts and service copy. Pages, structured data, the sitemap and llms.txt all read from here. */
export const site = {
  name: "Abdullah Graphics",
  url: "https://abdullahgraphics.pro",
  founder: "Muhammad Abdullah Yousaf",
  summary:
    "Abdullah Graphics is a design studio for Amazon and e-commerce brands. It researches what buyers want, creates product designs in batches, and makes the print files and listing images each product needs. It was founded by Muhammad Abdullah Yousaf.",
};

export const linkedin = "https://www.linkedin.com/in/muhammadabdullahyousaf";

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  { q: "What does Abdullah Graphics do?", a: "Abdullah Graphics designs products and listing images for Amazon and e-commerce brands. The work covers market research, design ideas, print-ready artwork and a full image set for each listing." },
  { q: "How fast is delivery?", a: "The first draft usually arrives within 24 to 48 hours. For larger batches we agree a delivery schedule before starting." },
  { q: "What files do we receive?", a: "Print-ready PNG at 300 DPI and PDF with bleed, plus source files where the product needs them. Listing images come as square files, ready to upload." },
  { q: "Do you use AI?", a: "Yes. AI image generation is part of how we produce at volume. A designer directs, edits and checks every file before you see it." },
  { q: "Can you keep one character the same in every picture?", a: "Yes. We set the character's look first, front and back, then keep the same face, hair and clothes in every new scene. It works for children's books, brand mascots and games." },
  { q: "Can you match our existing brand?", a: "Yes. Send your guidelines or your best listings and we will build the batch around them." },
  { q: "What about revisions?", a: "Revisions are included. We keep refining until you approve the design." },
  { q: "How is a batch priced?", a: "By product type, number of designs and images per design. Bulk orders get a lower rate per design. Send a brief and we will quote it." },
];

export type Service = {
  slug: string; name: string; title: string; description: string; h1: string; answer: string;
  gets: { title: string; text: string }[]; shotsTitle: string; shots: string[]; faqs: Faq[];
};

/** Add a service here once there is real work to show. Its page, links, sitemap entry and structured data follow. */
export const services: Service[] = [
  {
    slug: "amazon-product-design",
    name: "Product designs",
    title: "Amazon product design service in bulk",
    description: "Original artwork for controllers, blankets, signs, flags, rugs and more, designed in batches and delivered print-ready at 300 DPI.",
    h1: "Amazon product designs, made in batches",
    answer: "We design the artwork for printed and custom products sold on Amazon, such as controllers, blankets, metal signs, tapestries, flags and magnets. Every design is sized to its product and delivered as a print-ready file at 300 DPI.",
    gets: [
      { title: "Print-ready files", text: "PNG at 300 DPI and PDF with bleed, set to the product's exact size and wrap." },
      { title: "A range that belongs together", text: "Many designs for one product, each different, all clearly from the same brand." },
      { title: "Revisions until it is right", text: "We keep refining until you approve each design." },
    ],
    shotsTitle: "Designs across different products",
    shots: ["xbox-6", "blanket-3", "sign-15", "tapestry-14", "arch-5", "rug-1", "cornhole-8", "dish-10"],
    faqs: [
      { q: "Which products can you design for?", a: "Controllers, blankets, tapestries, metal signs, business signs, garden and feather flags, rugs, canvas, dishwasher and fridge magnets, car magnets, cornhole boards, arch backdrops and more. If your product has a printable surface, send its size or template." },
      { q: "How many designs can we order at once?", a: "Start with one to see the quality, or order hundreds. Bulk orders get a lower rate per design and an agreed delivery schedule." },
      { q: "Can you design custom orders for our customers?", a: "Yes. We turn customer requests, names and photos into finished artwork that is ready to print." },
    ],
  },
  {
    slug: "amazon-listing-images",
    name: "Listing images",
    title: "Amazon listing images and product mockups",
    description: "Complete Amazon image sets: main image, size guide, benefits, close-ups and lifestyle shots, built around one design and ready to upload.",
    h1: "Amazon listing images that answer the buyer's questions",
    answer: "We make the full image set for an Amazon listing. A typical set has seven or eight square images: the main image on white, size, close-up detail, key benefits, other uses and the product in a real setting.",
    gets: [
      { title: "A main image on white", text: "The product alone and filling the frame, as Amazon asks for in search results." },
      { title: "One job for each image", text: "Size, material, benefits and use each get their own image, so shoppers are not left guessing." },
      { title: "The same style across your catalog", text: "New designs drop into the same mockups, so every listing looks like your brand." },
    ],
    shotsTitle: "One complete set for a blanket",
    shots: ["catset-0", "catset-2", "catset-3", "catset-4", "catset-5", "catset-6", "catset-8", "catset-9"],
    faqs: [
      { q: "How many images does an Amazon listing need?", a: "We usually make seven or eight. That covers the main image, size, detail, benefits, uses and at least one real setting without repeating anything." },
      { q: "Do we need to send product photos?", a: "Not always. For many printed products we can work from the design and a product mockup. If your product is unusual, a few clear photos help us match it." },
      { q: "Can you update images for a listing we already have?", a: "Yes. Send the listing link and we will suggest which images to replace first." },
    ],
  },
  {
    slug: "product-design-research",
    name: "Research and ideas",
    title: "Amazon product research and design ideas",
    description: "Market research that ends in named design concepts you can approve, using Amazon Brand Analytics, Helium 10 and social trends.",
    h1: "Product research that ends in designs you can approve",
    answer: "We find out what buyers are searching for and turn it into named design concepts. The research uses Amazon Brand Analytics and Helium 10 for demand, and Reddit, X and TikTok for what people respond to right now.",
    gets: [
      { title: "Niche and trend findings", text: "Where the demand is, what competitors already sell and what is missing." },
      { title: "A concept list to approve", text: "Named ideas, more than 1,000 in a full research cycle. You choose what goes ahead." },
      { title: "A direct path to finished designs", text: "Approved concepts go straight into design, with nothing lost in a handover." },
    ],
    shotsTitle: "Concepts that became designs",
    shots: ["land-13", "art-3", "fridge-2", "sofa-14", "land-17", "art-7", "blanket-7", "xbox-23"],
    faqs: [
      { q: "Can we buy research without the design work?", a: "Yes. You can start with research and a concept list, then decide who makes the designs." },
      { q: "Do you need access to our Amazon account?", a: "Not to begin. Your own Brand Analytics reports make the research more accurate, and you can export and send them without sharing a login." },
      { q: "How do you avoid copying other sellers?", a: "Competitor listings show us what buyers want. The artwork itself is made new for your brand." },
    ],
  },
];

/** The studio and the person behind it, as search engines and AI assistants read them. */
export const studio = {
  "@type": "ProfessionalService", "@id": `${site.url}/#studio`, name: site.name, url: site.url,
  description: site.summary, image: `${site.url}/share/cover.jpg`, logo: `${site.url}/icon.svg`, areaServed: "Worldwide",
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
  founder: { "@id": `${site.url}/#founder` }, sameAs: upwork,
  knowsAbout: ["Amazon listing images", "Product design", "Print on demand design", "Product mockups", "AI image generation", "Consistent character design", "Children's book illustration", "Book formatting", "Midjourney"],
  hasOfferCatalog: {
    "@type": "OfferCatalog", name: "Services",
    itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", "@id": `${site.url}/services/${s.slug}#service`, name: s.name, url: `${site.url}/services/${s.slug}` } })),
  },
};
export const founder = {
  "@type": "Person", "@id": `${site.url}/#founder`, name: site.founder, alternateName: "Abdullah", jobTitle: "Graphic designer and AI artist", url: `${site.url}/about`,
  address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" }, knowsLanguage: ["en", "ur"],
  worksFor: { "@id": `${site.url}/#studio` }, sameAs: [linkedin, ...upwork],
};
