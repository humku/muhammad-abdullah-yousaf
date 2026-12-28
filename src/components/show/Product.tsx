"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { made, works, type Shot } from "../themes/work";
import { Hello } from "../cat/Kitty";
import Close from "./Close";
import { all, startFor } from "./nav";
import Shell from "./Shell";
import Tile from "./Tile";
import { Grid, Look } from "./Viewer";

/** One product on its own page: every design, the listing set for one of them, and more products. */
export default function Product({ id }: { id: string }) {
  const w = works.find((x) => x.id === id)!, at = all.indexOf(w), near = [1, 2, 3, 4].map((n) => all[(at + n) % all.length]);
  const box = useRef<HTMLDialogElement>(null), [big, setBig] = useState<{ shots: Shot[]; at: number } | null>(null);
  useEffect(() => { const d = box.current!; if (big && !d.open) d.showModal(); if (!big && d.open) d.close(); }, [big]);
  const colours = { background: w.wall, color: w.ink, ["--b" as string]: w.ink, ["--c" as string]: w.wall };
  return (
    <Shell>{() => <>
      <section data-bar={`${w.wall} ${w.ink}`} className="px-[4vw] pb-[9vh] pt-[calc(60px+3vh)]" style={colours}>
        <Link href="/products" className="text">All products</Link>
        <div className="mb-[5vh] mt-[2vh] grid gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end md:gap-[4vw]">
          <div className="grid gap-3"><Hello say="Good choice." /><h1 className="big lg">{w.title}</h1></div>
          <div className="grid gap-5"><p className="lead">{w.line}</p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2"><Link href={startFor(w)} className="act"><span>{made[w.id].cta}</span></Link>{w.set && <a href="#listing-set" className="text">Listing set</a>}<a href={`/t/catalogue/${w.id}.jpg`} download={`abdullah-graphics-${w.id}.jpg`} className="text">Save catalogue</a></div>
          </div>
        </div>
        <Grid shots={w.shots} small pick={(i) => setBig({ shots: w.shots, at: i })} />
      </section>
      {w.set && <section id="listing-set" data-bar="#ffffff #101114" className="bg-white px-[4vw] pb-[9vh] pt-[calc(60px+5vh)] text-[#101114]">
        <div className="mb-[5vh] flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10"><h2 className="big lg">Listing set</h2><p className="lead md:max-w-[24em]">{w.about ?? `One design, ${w.set.length} images: the full set for its Amazon listing.`}</p></div>
        <Grid shots={w.set} pick={(i) => setBig({ shots: w.set!, at: i })} />
      </section>}
      <section data-bar="#fff3bf #3d2a00" className="bg-[#fff3bf] px-[4vw] pb-[9vh] pt-[calc(60px+5vh)] text-[#101114]">
        <div className="mb-[5vh] flex flex-wrap items-end justify-between gap-x-10 gap-y-3"><h2 className="big md">More products</h2><Link href="/products" className="text">See all products</Link></div>
        <div className="grid grid-cols-2 items-end gap-x-3 gap-y-8 md:grid-cols-4 md:gap-x-5">{near.map((x) => <Tile key={x.id} work={x} />)}</div>
      </section>
      <Close to={startFor(w)} />
      <dialog ref={box} aria-label={w.title} className="open-view" style={colours} onClose={() => setBig(null)}>{big && <Look work={w} shots={big.shots} at={big.at} set={(i) => setBig(i === null ? null : { ...big, at: i })} />}</dialog>
    </>}</Shell>
  );
}
