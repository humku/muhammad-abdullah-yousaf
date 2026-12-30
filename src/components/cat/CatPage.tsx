"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, type CSSProperties } from "react";
import Cat from "../show/Cat";
import { oldPlace } from "../show/nav";
import Shell from "../show/Shell";
import { listings, src } from "../site/work";

/** The other pages, in one quiet line. The button is the only loud thing to press. */
const more: [name: string, href: string][] = [["Product designs", "/products"], ["Characters", "/characters"], ["Books", "/books"], ["More work", "/more"]];
/** One blanket and the seven other pictures made for its listing. The numbers are the column and row each one is dealt to. */
const set = listings.find((l) => l.name === "Blanket")!.shots;
const places = [[2, 0], [3, 0], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2]];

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

/** There is nothing further down this page, so scrolling on opens the finished sets. */
function useOnward() {
  const router = useRouter();
  useEffect(() => {
    const born = Date.now(); let gone = false, sum = 0, last = 0, from = 0;
    const end = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    // The first moment is left alone, so a wheel still turning after the Back button does not leave again.
    const go = () => { if (gone || Date.now() - born < 700 || !end() || document.documentElement.style.overflow === "hidden") return; gone = true; settle(); router.push("/listing-images"); };
    const wheel = (e: WheelEvent) => { if (e.ctrlKey) return; const now = Date.now(); if (now - last > 400 || e.deltaY < 0 || !end()) sum = 0; last = now; if (end()) sum += Math.max(0, e.deltaY); if (sum > 90) go(); };
    const down = (e: TouchEvent) => { from = end() ? e.touches[0].clientY : 0; };
    const move = (e: TouchEvent) => { if (from && e.touches.length === 1 && from - e.touches[0].clientY > 70) go(); };
    const key = (e: KeyboardEvent) => { if (["ArrowDown", "PageDown"].includes(e.key) && !e.repeat) go(); };
    addEventListener("wheel", wheel, { passive: true }); addEventListener("touchstart", down, { passive: true }); addEventListener("touchmove", move, { passive: true }); addEventListener("keydown", key);
    return () => { removeEventListener("wheel", wheel); removeEventListener("touchstart", down); removeEventListener("touchmove", move); removeEventListener("keydown", key); };
  }, [router]);
}

function Landing() {
  useOnward();
  return (
    <section data-bar="#ffb8d9 #3a0d3f" className="land">
      <div className="land-text">
        <h1 className="fat out">Your product in. <br />8 Amazon images&nbsp;out.</h1>
        <p className="say">I&apos;m Abdullah. I turn one product into the full picture set shoppers want to see before they buy: main image, sizes, benefits and real rooms.</p>
        <div className="cta">
          <Link href="/start?for=listing-images" className="go">Get my 8 images</Link>
          <Link href="/listing-images" className="see">See finished sets</Link>
          <p>Send your product and get a plan and a quote back. The first draft usually takes 24 to 48 hours.</p>
        </div>
        <nav aria-label="Other work" className="also"><span>I also make</span>{more.map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}</nav>
      </div>
      <div className="proof">
        <div className="land-side"><img src="/cat/leg.webp" alt="" width={600} height={1500} className="wave" /><img src="/cat/body.webp" alt="" width={1200} height={750} className="chest" /><Cat big fur="/cat/face.webp" colour={null} /></div>
        <div className="deal">
          <figure><img src={src(set[0].id)} alt={set[0].alt} width={1200} height={1200} fetchPriority="high" /><figcaption>1 product</figcaption></figure>
          {set.slice(1).map((s, i) => { const [x, y] = places[i]; return <img key={s.id} src={src(s.id, true)} alt={s.alt} style={{ "--x": `${(0.5 - x) * 100}%`, "--y": `${(0.5 - y) * 100}%`, animationDelay: `${0.35 + i * 0.09}s` } as CSSProperties} />; })}
          <p className="fat">8 images</p>
        </div>
      </div>
    </section>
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
