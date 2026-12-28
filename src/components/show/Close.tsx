"use client";
import Link from "next/link";
import { drag } from "../cat/drag";
import Kitty from "../cat/Kitty";
import { whatsapp } from "../site/work";

/** How every page ends: start a project, or carry on to the next page. Each page has its own stickers. */
export default function Close({ title = "Tell us what you sell", to = "/start", next, stickers = ["04", "45"] }: { title?: string; to?: string; next?: [label: string, href: string]; stickers?: [string, string] | string[] }) {
  return (
    <section data-bar="#ff9fd0 #3a0d3f" className="close">
      <div className="grid justify-items-start gap-6">
        <h2 className="big lg">{title}</h2>
        <p className="lead">Send the product and how many designs you have in mind. You get a plan and a quote back.</p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3"><Link href={to} className="act"><span>Start a project</span></Link><a href={whatsapp} className="text">Message us on WhatsApp</a>{next && <Link href={next[1]} className="text">{next[0]}</Link>}</div>
      </div>
      <div className="gang">{stickers.map((n, i) => <div key={n} className="stk" style={{ ["--r" as string]: `${i ? 9 : -8}deg` }} onPointerDown={(e) => drag(e, e.currentTarget)}><img src={`/cat/stk-${n}.webp`} alt="" draggable={false} loading="lazy" /></div>)}<Kitty /></div>
    </section>
  );
}
