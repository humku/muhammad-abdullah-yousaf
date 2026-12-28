import Logo from "./Logo";
import { services, site } from "./studio";
import { upwork, whatsapp } from "./work";
import Wordmark from "../show/Wordmark";

const link = "inline-flex min-h-[44px] items-center no-underline hover:underline";
export const heading = "big lg";
export const button = "act justify-self-start";

export const Header = () => (
  <header className="flex flex-wrap items-center justify-between gap-x-8 bg-white px-[4vw] py-2 text-black">
    <a href="/" className={`${link} gap-3 text-2xl font-extrabold tracking-tight`}><Logo className="h-8 w-8 shrink-0" />{site.name}</a>
    <nav aria-label="Main" className="flex flex-wrap gap-x-6 font-bold">
      {services.map((s) => <a key={s.slug} href={`/services/${s.slug}`} className={`${link} max-md:hidden`}>{s.name}</a>)}
      <a href="/#brief" className={link}>Start a project</a>
    </nav>
  </header>
);

export const Footer = () => (
  <footer className="grid gap-8 overflow-hidden bg-[#101114] px-[4vw] pb-[5vw] pt-14 text-white md:grid-cols-[2fr_1fr_1fr]">
    <div>
      <a href="/" className={`${link} gap-3 text-2xl font-extrabold tracking-tight`}><Logo className="h-8 w-8 shrink-0" />{site.name}</a>
      <p className="max-w-[26em] text-neutral-300">Product designs and listing images for Amazon brands.</p>
    </div>
    <nav aria-label="Services" className="grid content-start justify-items-start">{services.map((s) => <a key={s.slug} href={`/services/${s.slug}`} className={link}>{s.name}</a>)}</nav>
    <nav aria-label="Contact" className="grid content-start justify-items-start"><a href="/#brief" className={link}>Send a brief</a><a href={whatsapp} className={link}>WhatsApp</a>{upwork.map((u, i) => <a key={u} href={u} className={link}>Upwork profile {i + 1}</a>)}</nav>
    <div className="mt-[4vh] md:col-span-3"><Wordmark name={site.name} /></div>
  </footer>
);

export const Questions = ({ items }: { items: { q: string; a: string }[] }) => (
  <div>
    {items.map((f) => (
      <details key={f.q} className="group border-0 border-t border-solid border-current">
        <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-3 text-[20px] font-bold md:text-[24px] [&::-webkit-details-marker]:hidden">{f.q}<span aria-hidden="true" className="text-3xl font-normal group-open:rotate-45 transition-transform duration-300">+</span></summary>
        <p className="max-w-[36em] pb-6 text-lg">{f.a}</p>
      </details>
    ))}
  </div>
);

/** Structured data for search engines and AI assistants. */
export const JsonLd = ({ data }: { data: object[] }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify({ "@context": "https://schema.org", "@graph": data }).replace(/</g, "\\u003c"),
  }} />
);

export const faqData = (items: { q: string; a: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
