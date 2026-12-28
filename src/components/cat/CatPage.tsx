"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { calm, useWhileSeen } from "../show/motion";
import { oldPlace, pageOf, startFor } from "../show/nav";
import Shell from "../show/Shell";
import BriefForm from "../site/BriefForm";
import { faqs, services as pages } from "../site/studio";
import { whatsapp } from "../site/work";
import { fans, products, review, services, web, works, type Work } from "../themes/work";
import { drag } from "./drag";
import Kitty from "./Kitty";

const stk = (n: string) => `/cat/stk-${n}.webp`, pic = (k: string) => `/t/m/${k}.webp`;
const face = (w: Work) => pic(w.shots[w.face ?? 0].k);
const count = products.reduce((n, w) => n + w.shots.length, 0);
const vars = (v: Record<string, string>) => v as CSSProperties;

/* Sticker drop */
const stickers: [n: string, name: string, cls: string, r: number][] = [
  ["48", "Magic cat", "a", -9], ["04", "Waffle dog", "b", 8], ["12", "Too much frosting", "c", 7], ["45", "Espresso yourself", "d", -8], ["09", "Boo crew", "e", 6], ["51", "Watermelon crush", "f", -7], ["50", "Just moo it later", "g", -5], ["49", "Stay cool, stay sweet", "h", 9],
];
const Stickers = () => (
  <section id="top" data-bar="#ffb8d9 #3a0d3f" className="drop1">
    {stickers.map(([n, name, cls, r]) => <div key={n} className={`stk ${cls}`} style={vars({ "--r": `${r}deg` })} onPointerDown={(e) => drag(e, e.currentTarget)}><img src={stk(n)} alt={`${name} magnet design`} draggable={false} /></div>)}
    <h1 className="fat out">Pawfect designs <br />for brands that sell</h1>
    <p className="note">From market research to finished artwork and every image on the listing. Drag the stickers, they are real designs.</p>
    <div className="row"><Link href="/start" className="act"><span>Start a project</span></Link><a href="#menu" className="act soft"><span>See the menu</span></a></div>
  </section>
);

/* Knock it off */
const stock: [string, string][] = [["/t/w/spin-bakery.webp", "Happy bakery controller"], [stk("48"), "Magic cat magnet"], [stk("04"), "Waffle dog magnet"], [stk("46"), "Mocha mood magnet"], ["/t/w/spin-raccoon.webp", "Raccoon controller"], [stk("51"), "Watermelon crush magnet"], [stk("12"), "Frosting magnet"], [stk("50"), "Just moo it later magnet"], ["/t/w/spin-royal.webp", "Royal controller"], [stk("09"), "Boo crew magnet"], [stk("49"), "Stay sweet magnet"], [stk("47"), "Pancake bunny magnet"], ["/t/w/spin-snake.webp", "Emerald snake controller"], [stk("57"), "Carrot cutie magnet"], [stk("53"), "Grumpy monster magnet"]];
function Shelf() {
  const root = useRef<HTMLElement>(null), wall = useRef<HTMLDivElement>(null), next = useRef(6), mine = useRef(false), busy = useRef(new Set<number>());
  const [has, setHas] = useState([0, 1, 2, 3, 4, 5]), [state, setState] = useState<Record<number, "fall" | "land" | undefined>>({}), [paw, setPaw] = useState<{ x: number; y: number; n: number } | null>(null);
  const knock = useRef((i: number) => {
    const box = wall.current, it = box?.querySelectorAll<HTMLElement>(".it")[i];
    if (!box || !it || busy.current.has(i)) return;
    busy.current.add(i);
    const p = box.getBoundingClientRect(), r = it.getBoundingClientRect();
    setPaw({ x: r.left - p.left - 34, y: r.top - p.top + r.height * 0.42, n: Date.now() });
    window.setTimeout(() => setState((s) => ({ ...s, [i]: "fall" })), 180);
    window.setTimeout(() => { const to = next.current++ % stock.length; setHas((h) => h.map((x, n) => (n === i ? to : x))); setState((s) => ({ ...s, [i]: "land" })); busy.current.delete(i); }, 1150);
  });
  const play = useRef(() => { if (calm()) return; let k = 0; const t = window.setInterval(() => { if (!mine.current) knock.current([1, 3, 5, 0, 4, 2][k++ % 6]); }, 2800); return () => clearInterval(t); });
  useWhileSeen(root, play.current);
  return (
    <section ref={root} id="shelf" data-bar="#ffb199 #46102a" className="shelf two">
      <div className="grid content-center justify-items-start gap-6">
        <h2 className="fat huge">Designs that fly off the shelf</h2>
        <p className="say">{count} designs across {products.length} products, all made to be sold. Go on, knock one off. The cat would.</p>
        <Link href="/products" className="act"><span>See all the designs</span></Link>
      </div>
      <div ref={wall} className="boards"><Kitty className="sits" />
        {[0, 1].map((r) => <div key={r} className="board">{[0, 1, 2].map((c) => { const i = r * 3 + c, [src, name] = stock[has[i]]; return <button key={c} type="button" className="it" data-go={state[i]} aria-label={`Knock the ${name} off the shelf`} onClick={() => { mine.current = true; knock.current(i); }}><img key={has[i]} src={src} alt="" /></button>; })}</div>)}
        {paw && <img key={paw.n} src="/cursor/open-2x.png" alt="" className="swat" style={{ left: paw.x, top: paw.y }} />}
      </div>
    </section>
  );
}

/* The author's review */
const Review = () => (
  <section id="review" data-bar="#d9f1ff #0b2b45" className="review two">
    <figure className="m-0"><blockquote className="m-0">{review.text}</blockquote>
      <figcaption><span aria-hidden="true" className="flex gap-1">{[0, 1, 2, 3, 4].map((i) => <svg key={i} viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor"><path d="M12 14.500c-3 0-5.500 2.300-5.500 4.400 0 1.700 1.500 2.300 2.800 2.300 1.100 0 1.700-.4 2.700-.4s1.600.4 2.700.4c1.300 0 2.800-.6 2.800-2.300 0-2.100-2.500-4.400-5.500-4.400Z" /><circle cx="5" cy="12.500" r="2.300" /><circle cx="9.200" cy="8" r="2.500" /><circle cx="14.800" cy="8" r="2.500" /><circle cx="19" cy="12.500" r="2.300" /></svg>)}</span><b>{review.score}</b><span>{review.who}</span></figcaption>
      <Link href="/characters#liquid" className="act mt-7"><span>Meet his mascot</span></Link></figure>
    <img src={web("la-joy")} alt="Blue mascot from The Liquid Accordion jumping for joy" className="hop" loading="lazy" />
  </section>
);

/* Cat café */
function Cafe() {
  const root = useRef<HTMLElement>(null), all = [...products, ...fans], held = useRef(false), [on, setOn] = useState(0), w = all[on];
  const serve = (i: number) => { held.current = true; setOn(i); };
  const play = useRef(() => { if (calm()) return; const t = window.setInterval(() => { if (!held.current) setOn((i) => (i + 1) % products.length); }, 2400); return () => clearInterval(t); });
  useWhileSeen(root, play.current);
  const line = (x: Work, i: number) => <li key={x.id}><Link href={pageOf(x)} prefetch={false} data-on={on === i || undefined} onPointerEnter={() => serve(i)} onFocus={() => serve(i)}><span>{x.name}</span><i aria-hidden="true" /><small>{x.shots.length}</small></Link></li>;
  return (
    <section ref={root} id="menu" data-bar="#ffffff #0c4434" className="cafe">
      <div className="awning" aria-hidden="true" />
      <div className="cafe-in">
        <div>
          <h2 className="fat big1">What are you having today?</h2>
          <p className="say mt-4">Every product comes with its designs and a full listing set. The number is how many designs are ready to see.</p>
          <ul className="menu">{products.map(line)}</ul>
          {fans.length > 0 && <><h3 className="fat mt-8 text-[30px]">Secret menu, for the fans</h3><ul className="menu">{fans.map((x, i) => line(x, products.length + i))}</ul></>}
        </div>
        <div className="counter"><div className="plate"><img key={w.id} src={face(w)} alt={`${w.name} design`} /></div><Kitty className="barista" /><div className="desk"><b className="fat">{w.name}</b><Link href={startFor(w)} className="act"><span>Place an order</span></Link></div></div>
      </div>
    </section>
  );
}

/* Cat computer */
const set = products.find((p) => p.id === "blankets")!.set!;
function Computer() {
  const [on, setOn] = useState(1), s = set[on];
  const bar = (name: string) => <b className="cap" onPointerDown={(e) => drag(e, e.currentTarget.parentElement!)}><span>{name}</span><span aria-hidden="true">x</span></b>;
  return (
    <section id="computer" data-bar="#cbb7ff #24124f" className="os">
      <div className="win w1" style={vars({ "--c": "#ff9fd0" })}>{bar("listing_images.txt")}<div className="p-[clamp(18px,2.2vw,34px)]"><h2 className="fat big1">One artwork in. A full listing out.</h2><p className="say mt-4">Main picture, sizes, uses, close-ups and real rooms, all made from the same file. Open one below, or drag the windows about.</p><Link href="/listing-images" className="act mt-6"><span>See every set</span></Link></div></div>
      <div className="win w2" style={vars({ "--c": "#ffe66d" })}>{bar("artwork.png")}<img src={web("art-octopus")} alt="Vintage octopus artwork" loading="lazy" draggable={false} /></div>
      <div className="win w3" style={vars({ "--c": "#7dffb2" })}>{bar(`image_${on + 1}_of_${set.length}.png`)}<img src={pic(s.k)} alt={s.alt} loading="lazy" draggable={false} /></div>
      <div className="task"><div role="group" aria-label="Open a listing image" className="files">{set.map((x, i) => <button key={x.k} type="button" aria-label={x.alt} aria-pressed={on === i} onClick={() => setOn(i)}><img src={pic(x.k)} alt="" loading="lazy" /></button>)}</div><span className="max-lg:hidden">9 lives left</span></div>
    </section>
  );
}

/* Big cat */
const seen = ["rugs", "tapestry", "canvas", "blankets", "cornhole", "posters"].map((id) => face(products.find((p) => p.id === id)!));
function BigCat() {
  const root = useRef<HTMLElement>(null), [n, setN] = useState(0);
  const play = useRef(() => { if (calm()) return; const t = window.setInterval(() => setN((x) => x + 1), 3400); return () => clearInterval(t); });
  useWhileSeen(root, play.current);
  useEffect(() => {
    const look = (e: PointerEvent) => { const r = root.current?.getBoundingClientRect(); if (!r || r.bottom < 0 || r.top > innerHeight) return; root.current!.style.setProperty("--x", ((e.clientX / innerWidth - 0.5) * 2).toFixed(3)); root.current!.style.setProperty("--y", ((e.clientY - r.top) / r.height - 0.6).toFixed(3)); };
    addEventListener("pointermove", look, { passive: true }); return () => removeEventListener("pointermove", look);
  }, []);
  return (
    <section ref={root} id="research" data-bar="#d8ff57 #111111" className="bigcat">
      <h2 className="fat huge">We see what sells</h2>
      <p className="say">Before we draw anything, we look at what buyers are searching for and turn it into design ideas you can approve.</p>
      <Link href="/services/product-design-research" className="act"><span>How the research works</span></Link>
      <div className="head"><svg viewBox="0 0 1000 620" aria-hidden="true"><path fill="#1a161c" d="M120 620V70c0-42 40-58 72-32l150 118c100-26 216-26 316 0L808 38c32-26 72-10 72 32v550z" /><path fill="#ff8fc7" d="M172 118l118 92c-52 24-90 52-118 88zM828 118l-118 92c52 24 90 52 118 88zM456 462h88c12 0 16 12 8 20l-42 40c-6 6-14 6-20 0l-42-40c-8-8-4-20 8-20z" /><path stroke="#fff" strokeWidth="9" strokeLinecap="round" d="M160 470l-190-34M160 520l-190 20M840 470l190-34M840 520l190 20" /></svg>
        {[0, 1].map((e) => <span key={e} className="eye" style={{ [e ? "right" : "left"]: "19%" }}><img src={seen[(n + e) % seen.length]} alt="" loading="lazy" /></span>)}</div>
    </section>
  );
}

/* Characters, books and the rest */
const girl = works.find((w) => w.id === "girl")!.cast!;
function Friends() {
  const [who, setWho] = useState(0), c = girl[who];
  return (
    <section id="friends" data-bar="#ffffff #1b1420" className="friends">
      <h2 className="fat big1">Meet the rest of the litter</h2>
      <div className="cards">
        <article className="pal wide" style={{ background: c.wall, color: c.ink, ["--b" as string]: c.ink, ["--c" as string]: c.wall }}>
          <div className="grid content-start justify-items-start gap-4"><h3 className="fat mid">Same face, every picture</h3><p className="say">We design your character and keep it the same in every scene. Or bring your own, and we teach you how in Midjourney.</p>
            <div role="group" aria-label="Characters" className="row">{girl.map((x, i) => <button key={x.name} type="button" aria-pressed={i === who} onClick={() => setWho(i)} className="pill">{x.name}</button>)}</div><Link href="/characters" className="act"><span>See all characters</span></Link></div>
          <div className="photos">{c.shots.slice(1, 4).map((s) => <img key={s.k} src={web(s.k)} alt={s.alt} loading="lazy" />)}</div>
        </article>
        <article className="pal" style={{ background: "#ffd9a8", color: "#4a1f00", ["--b" as string]: "#4a1f00", ["--c" as string]: "#ffd9a8" }}><h3 className="fat mid">Story time</h3><p className="say">Covers, story scenes, coloring pages and page layout, ready for print and ebook.</p><div className="covers">{["pub-agreements", "pub-swing", "book-scroll"].map((k, i) => <img key={k} src={web(k)} alt={["The Outlier Agreements", "The Perfect Swing", "The Lost Scroll of Integrity"][i] + " book cover"} loading="lazy" />)}</div><Link href="/books" className="act"><span>See the books</span></Link></article>
        <article className="pal" style={{ background: "#c5b8ff", color: "#24124f", ["--b" as string]: "#24124f", ["--c" as string]: "#c5b8ff" }}><h3 className="fat mid">Other tricks</h3><p className="say">Moving pictures, YouTube thumbnails, phone photos turned into product photos, and 4K for print.</p><div className="photos few">{["cat-party", "cat-golf"].map((k) => <img key={k} src={web(k)} alt={k === "cat-party" ? "Cat character at a party" : "Cat character playing golf"} loading="lazy" />)}</div><Link href="/more" className="act"><span>See more work</span></Link></article>
      </div>
    </section>
  );
}

/* Group chat */
const talk: { me?: boolean; t?: string; p?: string[] }[] = [{ me: true, t: "hii i sell rugs. i need designs" }, { t: "say less. what vibe?" }, { me: true, t: "anything but boring" }, { p: ["rug-41", "rug-01", "rug-45"] }, { me: true, t: "omg. listing images too?" }, { t: "already on it" }, { p: ["set-rugs-1", "set-rugs-2", "set-rugs-3"] }, { me: true, t: "ok obsessed" }, { t: "pawfect" }];
function Chat() {
  const root = useRef<HTMLElement>(null), [n, setN] = useState(5);
  const play = useRef(() => { if (calm()) return; const t = window.setInterval(() => setN((x) => (x > talk.length + 1 ? 1 : x + 1)), 1500); return () => clearInterval(t); });
  useWhileSeen(root, play.current);
  return (
    <section ref={root} id="services" data-bar="#a9d8ff #0a2748" className="chat two">
      <div><h2 className="fat big1">Text the cat. Get the designs.</h2>
        <ul className="jobs">{services.map(([h, p]) => { const page = pages.find((s) => s.name === h); return <li key={h}><h3>{page ? <Link href={`/services/${page.slug}`}>{h}</Link> : h}</h3><p>{p}</p></li>; })}</ul></div>
      <div className="phone" aria-hidden="true"><header><Kitty /><div><b>Abdullah Graphics</b><small>usually napping</small></div></header><div className="msgs">{talk.slice(0, n).map((m, i) => <div key={i} className={`msg ${m.me ? "me" : ""} ${m.p ? "pics" : ""}`}>{m.t ?? m.p!.map((k) => <img key={k} src={pic(k)} alt="" />)}</div>)}</div></div>
    </section>
  );
}

const Ask = () => (
  <section id="questions" data-bar="#fff3bf #3d2a00" className="ask">
    <h2 className="fat big1">Curious? So is the cat.</h2>
    <div className="grid gap-3">{faqs.map((f) => <details key={f.q}><summary>{f.q}<img src="/cursor/beans.png" alt="" /></summary><p>{f.a}</p></details>)}</div>
  </section>
);

const Start = () => (
  <section id="brief" data-bar="#ff9fd0 #3a0d3f" className="begin two">
    <div className="grid content-start justify-items-start gap-6"><h2 className="fat huge">Tell us what you need</h2><p className="say">Send the product and how many designs you have in mind. You get a plan and a quote back. Bulk orders get a lower rate per design.</p><p className="say">Prefer to chat? <a href={whatsapp} className="font-extrabold">Message us on WhatsApp</a>.</p><Kitty className="waits" /></div>
    <div className="paper"><BriefForm /></div>
  </section>
);

export default function CatPage() {
  // Links made while everything was one page, such as /#growth or /#girl, still lead to the right place.
  useEffect(() => {
    const go = () => { const id = location.hash.slice(1), to = id && !document.getElementById(id) && oldPlace(id); if (to) location.replace(to); };
    go(); addEventListener("hashchange", go); return () => removeEventListener("hashchange", go);
  }, []);
  return <Shell>{() => <><Stickers /><Shelf /><Review /><Cafe /><Computer /><BigCat /><Friends /><Chat /><Ask /><Start /></>}</Shell>;
}
