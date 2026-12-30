"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { made, works, type Shot } from "../themes/work";
import Cover from "../cat/Cover";
import { Questions } from "../site/Chrome";
import Close from "./Close";
import { facts } from "./facts";
import { all, pageOf, startFor } from "./nav";
import Shell from "./Shell";
import { small } from "./Tile";
import { Grid, Look } from "./Viewer";

/** One product on its own page: every design, the listing set for one of them, what the buyer receives, and more products. */
export default function Product({ id }: { id: string }) {
  const w = works.find((x) => x.id === id)!, at = all.indexOf(w), before = all[(at + all.length - 1) % all.length], after = all[(at + 1) % all.length];
  const f = facts[w.id];
  const box = useRef<HTMLDialogElement>(null), [big, setBig] = useState<{ shots: Shot[]; at: number } | null>(null);
  useEffect(() => { const d = box.current!; if (big && !d.open) d.showModal(); if (!big && d.open) d.close(); }, [big]);
  const colours = { background: w.wall, color: w.ink, ["--b" as string]: w.ink, ["--c" as string]: w.wall };
  const turn = (x: typeof w, say: string, to: "prev" | "next") => <Link href={pageOf(x)} rel={to} className={`turn-to ${to}`}><img src={small(x, x.shots[x.face ?? 0])} alt={x.shots[x.face ?? 0].alt} loading="lazy" /><span><small>{say}</small><b className="fat">{x.name}</b></span></Link>;
  return (
    <Shell>{() => <>
      <Cover say="Good choice." title={w.title} line={w.line} menu={[["Designs", "#designs", w.shots.length], ...(w.set ? [["Listing set", "#listing-set", w.set.length] as [string, string, number]] : []), ["Files and questions", "#files", f.faqs.length], ["All products", "/products", all.length]]}>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2"><Link href={startFor(w)} className="act"><span>{made[w.id].cta}</span></Link><a href={`/t/catalogue/${w.id}.jpg`} download={`abdullah-graphics-${w.id}.jpg`} className="text">Save catalogue</a></div>
      </Cover>
      <section id="designs"><div className="sheet-top"><h2 className="big md">Designs</h2><span>Page {at + 1} of {all.length}</span></div><Grid shots={w.shots} small pick={(i) => setBig({ shots: w.shots, at: i })} /></section>
      {w.set && <section id="listing-set"><div className="sheet-top"><h2 className="big md">Listing set</h2><span>{w.about ?? `One design, ${w.set.length} images: the full set for its Amazon listing.`}</span></div><Grid shots={w.set} pick={(i) => setBig({ shots: w.set!, at: i })} /></section>}
      <section id="files" className="grid gap-x-[5vw] gap-y-12 lg:grid-cols-2">
        <div>
          <h2 className="big md">{f.one} files, ready to print</h2>
          <p className="lead mt-5">{f.intro}</p>
          <dl className="specs">{[["Size", f.size], ["Print files", "PNG at 300 DPI and PDF with bleed"], ...(w.set ? [["Listing images", `${w.set.length} for the design on this page`]] : []), ["First draft", "Usually in 24 to 48 hours"], ["Changes", "We refine it until you approve"]].map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
        </div>
        <div><h2 className="big md mb-6">Good to know</h2><div className="ask-list"><Questions items={f.faqs} /></div></div>
      </section>
      <nav aria-label="Turn the page" className="turns">{turn(before, "Page before", "prev")}{turn(after, "Next page", "next")}</nav>
      <Close to={startFor(w)} />
      <dialog ref={box} aria-label={w.title} className="open-view" style={colours} onClose={() => setBig(null)}>{big && <Look work={w} shots={big.shots} at={big.at} set={(i) => setBig(i === null ? null : { ...big, at: i })} />}</dialog>
    </>}</Shell>
  );
}
