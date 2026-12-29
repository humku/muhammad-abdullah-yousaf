"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import Cat from "../show/Cat";
import { calm } from "../show/motion";
import { oldPlace } from "../show/nav";
import Shell from "../show/Shell";
import { whatsapp } from "../site/work";
import { products, web, works } from "../themes/work";
import { ProductsCover } from "./covers";
import { drag } from "./drag";

const pic = (k: string) => `/t/m/${k}.webp`;
const face = (id: string) => { const w = products.find((p) => p.id === id)!; return pic(w.shots[w.face ?? 0].k); };
const set = products.find((p) => p.id === "blankets")!.set!;
const girl = works.find((w) => w.id === "girl")!.cast!;

/** What the cat shows, one kind of work at a time. More pictures can be added to any line. */
const work: { name: string; href: string; line: string; pics: string[] }[] = [
  { name: "Product designs", href: "/products", line: "Researched, designed and ready to print", pics: ["blankets", "rugs", "canvas"].map(face) },
  { name: "Listing images", href: "/listing-images", line: "Every picture an Amazon listing needs", pics: [1, 2, 3].map((i) => pic(set[i].k)) },
  { name: "Consistent characters", href: "/characters", line: "The same face in every AI picture", pics: girl.slice(0, 3).map((c) => web(c.shots[1].k)) },
  { name: "Books", href: "/books", line: "Covers, story scenes and page layout", pics: ["pub-agreements", "la-joy", "pub-swing"].map(web) },
  { name: "More work", href: "/more", line: "Moving pictures, thumbnails and photo work", pics: ["cat-party", "cat-golf"].map(web) },
];
const stickers: [n: string, name: string, cls: string, r: number][] = [["04", "Waffle dog", "a", 8], ["48", "Magic cat", "b", -9], ["09", "Boo crew", "c", 6], ["51", "Watermelon crush", "d", -7]];

/** The wheel keeps turning for a moment after the page changes. Without this the visitor would land halfway down the next page. */
function settle() {
  const start = Date.now(); let last = start, there = 0;
  const stop = (e: Event) => { e.preventDefault(); last = Date.now(); };
  addEventListener("wheel", stop, { passive: false });
  const t = window.setInterval(() => {
    const now = Date.now(); if (location.pathname !== "/") there ||= now;
    if (now - start > 5000 || (there && now - there > 300 && (now - last > 180 || now - there > 1200))) { clearInterval(t); removeEventListener("wheel", stop); }
  }, 50);
}

/** Scrolling past the end carries on to the Products page. The last screen here is a copy of the top of that page. */
function useOnward() {
  const router = useRouter(), end = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let moved = false, armed = false, gone = false, tabbing = false;
    const hand = (e: Event) => { moved = true; tabbing = (e as KeyboardEvent).key === "Tab"; };
    const look = () => {
      const el = end.current; if (!el || gone) return;
      const top = el.getBoundingClientRect().top;
      // Coming back here with the Back button lands on the work, not on the copy of the page just left.
      if (!moved) { if (top < innerHeight * 0.6) scrollTo({ top: scrollY + top - innerHeight, behavior: "instant" }); return; }
      if (top > innerHeight * 0.25) armed = true;
      if (armed && top <= 2 && !tabbing && !calm()) { gone = true; settle(); router.push("/products"); }
    };
    const kinds = ["wheel", "touchmove", "keydown", "pointerdown"] as const;
    kinds.forEach((k) => addEventListener(k, hand, { passive: true })); addEventListener("scroll", look, { passive: true });
    return () => { kinds.forEach((k) => removeEventListener(k, hand)); removeEventListener("scroll", look); };
  }, [router]);
  return end;
}

function Landing() {
  const [at, setAt] = useState(0), held = useRef(false), end = useOnward();
  const kind = at % work.length, w = work[kind], shown = w.pics[Math.floor(at / work.length) % w.pics.length];
  useEffect(() => { if (calm()) return; const t = window.setInterval(() => { if (!held.current && !document.hidden) setAt((n) => n + 1); }, 2800); return () => clearInterval(t); }, []);
  const hold = (i: number) => { held.current = true; setAt((n) => n - (n % work.length) + i); };
  return (
    <>
      <section data-bar="#ffb8d9 #3a0d3f" className="land">
        <div className="land-text">
          <div id="top" className="land-page">
            <h1 className="fat out">Pawfect designs <br />for brands that sell</h1>
            <p className="note">Hi, I&apos;m Abdullah, a designer who works with AI images. I take a product from market research to finished artwork and every image on the listing.</p>
            <div className="row"><Link href="/start" className="act"><span>Start a project</span></Link><a href="#work" className="act soft"><span>See what I do</span></a></div>
          </div>
          <div id="work" className="land-page">
            <h2 className="fat big1">What I do</h2>
            <p className="say">I direct the AI, then edit and check every picture myself.</p>
            <ul className="does" onPointerLeave={() => { held.current = false; }} onBlur={() => { held.current = false; }}>{work.map((x, i) => <li key={x.href}><Link href={x.href} data-on={kind === i || undefined} onPointerEnter={() => hold(i)} onFocus={() => hold(i)}><b>{x.name}</b><span>{x.line}</span></Link></li>)}</ul>
            <p className="said">I highly recommend him and will use him again when a project requires his skill set. <Link href="/books#liquid">Croft Edwards, 5.0 on Upwork</Link></p>
            <p className="m-0"><a href={whatsapp} className="font-extrabold">Message me on WhatsApp</a></p>
          </div>
        </div>
        <div className="land-side"><div className="shows">
          <span aria-hidden="true" className="wave"><img src="/cursor/open-2x.png" alt="" /></span>
          <Cat big fur="/cat/face.webp" colour={null} />
          <Link href={w.href} className="frame"><img key={shown} src={shown} alt={`${w.name}, an example`} /><b className="fat">{w.name}</b></Link>
        </div></div>
        <div className="drops">{stickers.map(([n, name, cls, r]) => <div key={n} className={`stk ${cls}`} style={{ "--r": `${r}deg` } as CSSProperties} onPointerDown={(e) => drag(e, e.currentTarget)}><img src={`/cat/stk-${n}.webp`} alt={`${name} magnet design`} draggable={false} /></div>)}</div>
      </section>
      <div ref={end} data-bar="#bdf0d6 #0c4434" className="onward"><ProductsCover from="/products" /><Link href="/products" className="peek"><span className="big md">All products</span></Link></div>
    </>
  );
}

export default function CatPage() {
  // Links made while everything was one page, such as /#growth or /#girl, still lead to the right place.
  useEffect(() => {
    const go = () => { const id = location.hash.slice(1), to = id && !document.getElementById(id) && oldPlace(id); if (to) location.replace(to); };
    go(); addEventListener("hashchange", go); return () => removeEventListener("hashchange", go);
  }, []);
  return <Shell>{() => <Landing />}</Shell>;
}
