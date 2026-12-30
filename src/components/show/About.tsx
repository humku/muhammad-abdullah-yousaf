"use client";
import Link from "next/link";
import Cover from "../cat/Cover";
import { linkedin, site } from "../site/studio";
import { upwork, whatsapp } from "../site/work";
import { review, web } from "../themes/work";
import Close from "./Close";
import Shell from "./Shell";

const about: [name: string, text: string][] = [
  ["Based in", "Lahore, Pakistan, working remotely with clients in other countries"],
  ["Freelancing since", "April 2023"],
  ["Made so far", "8,000+ product designs and 60+ freelance projects"],
  ["Client ratings", "5.0 on Freelancer.com, and 5 stars on 17 of 18 ratings on Upwork"],
  ["Tools", "Adobe Photoshop, Blender, Midjourney, FLUX, ComfyUI, ChatGPT Images, Ideogram, Veo and Kling"],
  ["Languages", "English and Urdu"],
];
const steps: [name: string, text: string][] = [
  ["Find the idea", "I look at what buyers search for and what is missing, then send you named ideas to choose from."],
  ["Make the artwork", "AI tools let me try many directions quickly. You see the best ones, not every one."],
  ["Fix it by hand", "I check every picture in Photoshop. Wrong letters, odd hands and blurry edges are fixed before you see it."],
  ["Deliver it ready", "You get print files at the right size, and the listing images that go with them."],
];
const published = [
  { k: "pub-agreements", alt: "Cover of The Outlier Agreements by Andrew McCombe", name: "The Outlier Agreements", did: "Cover, inside art and page layout", link: "https://www.amazon.com/Outlier-Agreements-Andrew-McCombe/dp/1763592049" },
  { k: "pub-swing", alt: "Cover of The Perfect Swing by Andrew McCombe", name: "The Perfect Swing", did: "Cover, inside art and page layout", link: "https://www.amazon.com/Perfect-Swing-Andrew-McCombe/dp/0646896997" },
  { k: "la-joy", alt: "The Liquid Accordion book mascot, a blue character jumping for joy", name: "The Liquid Accordion", did: "The mascot, made with Blender and AI", link: "https://www.amazon.com/Liquid-Accordion-Somatic-Embodiment-Coaching/dp/1968127151" },
];
const places: [name: string, href: string][] = [["LinkedIn", linkedin], ...upwork.map((u, i) => [`Upwork profile ${i + 1}`, u] as [string, string]), ["WhatsApp", whatsapp]];

/** Who does the work, how, and where to check it. */
export default function About() {
  return (
    <Shell>{() => <>
      <Cover say="He makes it. I supervise." title={<>Hi, I&apos;m <br />Abdullah</>} line="I'm a graphic designer and AI artist. I make product designs, listing images, characters and books for brands and authors."
        menu={[["Who I am", "#who", "Lahore"], ["How I work", "#how", steps.length], ["On sale on Amazon", "#published", published.length], ["Find me", "#find", places.length]]}>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2"><Link href="/start" className="act"><span>Start a project</span></Link><a href={linkedin} target="_blank" rel="me noopener" className="text">See my LinkedIn</a></div>
      </Cover>
      <section id="who" className="grid gap-x-[5vw] gap-y-10 lg:grid-cols-2">
        <div className="grid content-start gap-5">
          <h2 className="big md">Who I am</h2>
          <p className="lead">{site.name} is the design studio of {site.founder}, a graphic designer and AI artist in Lahore, Pakistan.</p>
          <p className="lead">I take a product from the first idea to artwork that is ready to print, and then make the pictures that sell it. Authors come to me for covers, page layout and characters that look the same on every page.</p>
        </div>
        <dl className="specs !mt-0">{about.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
      </section>
      <section id="how">
        <h2 className="big md mb-[4vh]">How I work</h2>
        <ol className="m-0 grid list-none gap-x-[4vw] gap-y-9 p-0 sm:grid-cols-2 lg:grid-cols-4">{steps.map(([name, text]) => <li key={name}><h3 className="fat m-0 text-[clamp(24px,1.9vw,34px)] font-normal leading-tight">{name}</h3><p className="mb-0 mt-3 text-[18px] font-semibold leading-snug">{text}</p></li>)}</ol>
      </section>
      <section id="published">
        <div className="sheet-top"><h2 className="big md">On sale on Amazon</h2><span>Three books you can look up, with my work in them.</span></div>
        <ul className="m-0 grid list-none gap-8 p-0 sm:grid-cols-3">{published.map((b) => (
          <li key={b.k}><a href={b.link} target="_blank" rel="noopener" className="group grid gap-4 text-current no-underline">
            <span className="soft relative block aspect-square overflow-hidden" style={{ background: b.k === "la-joy" ? "#ffc845" : "var(--tint)" }}><img src={web(b.k)} alt={b.alt} loading="lazy" className="absolute inset-[7%] h-[86%] w-[86%] object-contain transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.035]" /></span>
            <span className="grid gap-1 text-[18px] font-semibold"><b className="fat text-[clamp(22px,1.8vw,32px)] font-normal leading-tight group-hover:underline">{b.name}</b>{b.did}</span>
          </a></li>))}
        </ul>
      </section>
      <section id="find" className="grid gap-x-[5vw] gap-y-12 lg:grid-cols-2">
        <figure className="m-0">
          <h2 className="big md mb-6">What a client says</h2>
          <blockquote className="lead m-0">{review.text}</blockquote>
          <figcaption className="mt-5 text-[18px] font-extrabold">{review.who}, {review.score}</figcaption>
        </figure>
        <div>
          <h2 className="big md mb-6">Find me</h2>
          <nav aria-label="My profiles" className="board-menu !p-0">{places.map(([name, href]) => <a key={href} href={href} target="_blank" rel="me noopener"><span>{name}</span><i aria-hidden="true" /><small>Open</small></a>)}</nav>
        </div>
      </section>
      <Close stickers={["41", "56"]} next={["See products", "/products"]} />
    </>}</Shell>
  );
}
