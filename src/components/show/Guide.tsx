"use client";
import Link from "next/link";
import Cover from "../cat/Cover";
import { Questions } from "../site/Chrome";
import { web } from "../themes/work";
import Close from "./Close";
import { guides, guideUrl, type Pic } from "./guides";
import Shell from "./Shell";

const ratio = (p: Pic) => { const [w, h] = (p.ratio ?? "1/1").split("/").map(Number); return w / h; };
const link = "underline underline-offset-4";

/** One guide: the short answer first, then the pictures that explain it. */
export default function Guide({ slug }: { slug: string }) {
  const g = guides.find((x) => x.slug === slug)!;
  return (
    <Shell>{() => <>
      <Cover long say={g.say} title={g.title} line={g.answer}
        menu={[[g.part, "#steps", g.jobs.length], ["Common mistakes", "#mistakes", g.mistakes.length], ["Questions", "#questions", g.faqs.length], ["All guides", "/guides", guides.length]]}>
        <p className="m-0 text-[17px] font-bold">By <Link href="/about" className={link}>Abdullah</Link>, <time dateTime={g.date}>31 December 2026</time></p>
      </Cover>
      <section id="steps">
        <h2 className="big md mb-[6vh]">{g.part}</h2>
        <ol className="jobs">{g.jobs.map((j, i) => {
          const wide = j.pics.every((p) => ratio(p) > 1.5);
          return (
            <li key={j.name}>
              <div className="pics" style={{ flexDirection: wide ? "column" : "row" }}>{j.pics.map((p) => <img key={p.k} src={web(p.k)} alt={p.alt} loading={i ? "lazy" : "eager"} className="soft" style={{ aspectRatio: String(ratio(p)), flex: wide ? undefined : `${ratio(p)} 1 0` }} />)}</div>
              <div><h3 className="fat">{i + 1}. {j.name}</h3><p><b className="font-extrabold">{j.ask}</b></p><p>{j.text}</p></div>
            </li>);
        })}</ol>
      </section>
      <section id="mistakes" className="grid gap-x-[5vw] gap-y-8 lg:grid-cols-2">
        <h2 className="big md">Common mistakes</h2>
        <ul className="plain">{g.mistakes.map((m) => <li key={m}>{m}</li>)}</ul>
      </section>
      <section id="questions" className="grid gap-x-[5vw] gap-y-8 lg:grid-cols-2">
        <div>
          <h2 className="big md">Questions</h2>
          <p className="lead mt-5">{g.more.text} <Link href={g.more.href} className={link}>{g.more.label}</Link>.</p>
          <nav aria-label="More guides" className="board-menu mt-9 !p-0"><b className="fat">More guides</b>{guides.filter((x) => x !== g).map((x) => <Link key={x.slug} href={guideUrl(x)}><span>{x.title}</span></Link>)}</nav>
        </div>
        <div className="ask-list"><Questions items={g.faqs} /></div>
      </section>
      <Close title={g.end.title} to={g.end.to} stickers={g.end.stickers} next={[g.more.label, g.more.href]} />
    </>}</Shell>
  );
}

/** The list of guides. */
export const Guides = () => (
  <Shell>{() => <>
    <Cover say="I read them all. Twice." title="Guides" line="Short answers for Amazon sellers and authors, explained with finished work."
      menu={guides.map((g) => [g.name, guideUrl(g), `${g.jobs.length} ${g.slug.startsWith("amazon") ? "images" : "steps"}`] as [string, string, string])} />
    <section id="all-guides">
      <h2 className="big md mb-[5vh]">All guides</h2>
      <ul className="m-0 grid list-none gap-x-[2.5vw] gap-y-10 p-0 md:grid-cols-3">{guides.map((g) => {
        const p = g.jobs[g.slug.startsWith("resize") ? 3 : 0].pics.slice(-1)[0];
        return (
          <li key={g.slug}><Link href={guideUrl(g)} className="group grid gap-5 text-current no-underline">
            <span className="soft relative block aspect-[4/3] overflow-hidden bg-[var(--tint)]"><img src={web(p.k)} alt={p.alt} loading="lazy" className="absolute inset-[5%] h-[90%] w-[90%] object-contain transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.035]" /></span>
            <span className="grid gap-3"><b className="fat text-[clamp(24px,1.9vw,34px)] font-normal leading-tight group-hover:underline">{g.title}</b><span className="text-[18px] font-semibold leading-snug">{g.short}</span></span>
          </Link></li>);
      })}</ul>
    </section>
    <Close stickers={["44", "57"]} next={["See products", "/products"]} />
  </>}</Shell>
);
