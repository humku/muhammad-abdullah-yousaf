"use client";
import { Fragment, useEffect, useRef, useState, type FocusEvent } from "react";
import Picture, { Thumbs } from "./Compare";
import Img, { Near } from "./Img";
import { Clip, Music } from "./Motion";
import { PrintSheet, ratioOf, sheetRatio } from "./Views";
import Range, { openScene, Sheet } from "./Range";
import { services as pages } from "../site/studio";
import { fans, made, pitch, prints, products, review, services, src, works, type Work } from "./work";

const big = "text-balance text-[clamp(38px,5.2vw,84px)] font-extrabold leading-[.98] tracking-[-.04em]";

const title = "m-0 text-balance text-[clamp(34px,5vw,88px)] font-extrabold leading-[.95] tracking-[-.045em] md:[@media(max-height:700px)]:text-[46px]";
const pill = "inline-flex min-h-[48px] shrink-0 items-center whitespace-nowrap rounded-full px-6 text-[17px] font-bold no-underline transition-transform hover:scale-[1.03]";

function Scene({ work: w }: { work: Work }) {
  const [on, setOn] = useState(0);
  const [listing, setListing] = useState(false);
  if (w.shots[0].spin) return listing ? <Row work={w} turn={() => setListing(false)} /> : <Turntable work={w} on={on} pick={setOn} list={() => setListing(true)} />;
  return <Row work={w} />;
}

/** One controller on a full page of its own colour. */
function Turntable({ work: w, on, pick, list }: { work: Work; on: number; pick: (i: number) => void; list: () => void }) {
  const shot = w.shots[on];
  return (
    <div className="relative h-full transition-colors duration-500" style={{ background: shot.bg, color: shot.ink }}>
      <div className="absolute inset-x-0 bottom-[190px] top-[150px] md:max-lg:bottom-[250px] md:max-lg:top-[230px] lg:bottom-[2vh] lg:left-[22%] lg:top-[2vh]"><Picture shot={{ ...shot, bg: "transparent" }} className="h-full" /></div>
      <div className="pointer-events-none absolute left-[4vw] right-[4vw] top-[4vh] lg:right-auto lg:top-[7vh]"><h2 className={`${title} md:max-lg:!text-[64px] lg:max-w-[5.4em] lg:!text-[clamp(46px,7vw,118px)]`}>{w.title}</h2><p className="mt-3 max-w-[34em] text-[17px] leading-snug md:mt-5 md:text-xl lg:max-w-[20em]">{w.line}</p><All work={w} className="pointer-events-auto inline-flex md:hidden" /></div>
      <div className="absolute bottom-[3vh] left-[4vw] grid gap-4 md:bottom-[6vh] md:gap-6"><Thumbs shots={w.shots} on={on} pick={pick} className="md:max-lg:w-[352px] lg:w-[min(34vw,420px)]" /><div className="flex items-center gap-5"><a href="/#brief" className={pill} style={{ background: shot.ink, color: shot.bg }}>{made[w.id].cta}</a>{w.set && <button type="button" onClick={list} className="min-h-[44px] whitespace-nowrap border-0 bg-transparent p-0 text-[17px] font-bold text-current underline decoration-2 underline-offset-[5px]">Listing set</button>}</div></div>
      <div className="absolute right-[4vw] top-[4vh] hidden gap-7 md:flex"><All work={w} className="inline-flex" /><Save id={w.id} /></div>
    </div>
  );
}

/** The whole category as a single picture, to send to a buyer. */
const Save = ({ id }: { id: string }) => <a href={`/t/catalogue/${id}.jpg`} download={`yousaf-studio-${id}.jpg`} className="hidden min-h-[44px] items-center text-[17px] font-bold text-current underline decoration-2 underline-offset-[5px] md:inline-flex">Save catalogue</a>;

/** Back to the list this category was picked from. */
const All = ({ work: w, className }: { work: Work; className: string }) => {
  const fan = fans.includes(w);
  return <button type="button" onClick={() => openScene(fan ? "fan-range" : "range")} className={`min-h-[44px] items-center gap-1.5 whitespace-nowrap border-0 bg-transparent p-0 text-[17px] font-bold text-current underline decoration-2 underline-offset-[5px] ${className}`}><svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>{fan ? "Fan favorites" : "All products"}</button>;
};

type View = "sheet" | "design" | "set" | "print";

/** A title, then a row of large pictures running off the edge of the page. turn: goes back to the 3D view, for work that has one. */
function Row({ work: w, turn }: { work: Work; turn?: () => void }) {
  const [view, setView] = useState<View>(turn ? "set" : w.name ? "sheet" : "design");
  const [from, setFrom] = useState(0);
  const row = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState([0, 0]);
  useEffect(() => { const r = row.current; if (!r) return; const o = new ResizeObserver(() => setRoom([r.clientWidth, r.clientHeight - parseFloat(getComputedStyle(r).paddingBottom)])); o.observe(r); return () => o.disconnect(); }, [view]);
  const [more, setMore] = useState([false, true]);
  const look = () => { const r = row.current; if (r) setMore([r.scrollLeft > 20, r.scrollLeft < r.scrollWidth - r.clientWidth - 20]); };
  useEffect(() => { const r = row.current; if (r && from) { const s = r.querySelector<HTMLElement>(`[data-shot="${from}"]`); if (s) r.scrollTo({ left: r.scrollLeft + s.getBoundingClientRect().left - r.getBoundingClientRect().left - r.clientWidth * 0.04, behavior: "instant" }); }; look(); addEventListener("resize", look); return () => removeEventListener("resize", look); }, [view, from, room]);
  const m = made[w.id], flat = prints[w.id], still = w.shots.filter((s) => !s.video);
  const views: [View, string][] = turn ? [["sheet", "Turn in 3D"], ["set", "Listing set"]] : [...(w.name ? [["sheet", `All ${w.shots.length}`] as [View, string]] : []), ["design", w.name ? "One by one" : "Design"], ...(w.set ? [["set", "Listing set"] as [View, string]] : []), ...(flat ? [["print", "Print"] as [View, string]] : [])];
  const shots = view === "design" ? w.shots : view === "set" && w.set ? w.set : view === "print" && flat && flat !== "all" ? flat : still;
  const shape = (s: Work["shots"][number]) => (view === "print" ? sheetRatio(s) : ratioOf(s));
  // Pictures are never cut. Where a wide one would leave the page half empty, as on a phone, the next one goes under it.
  const [W, H] = room, gap = 12, most = W * 0.88, tall = (c: number[], w: number) => c.reduce((s, i) => s + w / shape(shots[i]), gap * (c.length - 1));
  const columns: number[][] = [];
  shots.forEach((_, i) => { const c = columns[columns.length - 1]; if (W && c && ((w.pairs && c.length < 2) || tall([...c, i], most) <= H * 1.15)) c.push(i); else columns.push([i]); });
  const wide = (c: number[]) => Math.floor(Math.min(most, (H - gap * (c.length - 1)) / c.reduce((s, i) => s + 1 / shape(shots[i]), 0)));
  const go = (d: number) => row.current?.scrollBy({ left: d * row.current.clientWidth * 0.6, behavior: "smooth" });
  const show = (v: View, i = 0) => { setFrom(i); setView(v); row.current?.scrollTo({ left: 0 }); };
  return (
    <div className="flex h-full flex-col gap-5 pt-[3.5vh] md:gap-[3.5vh] md:pt-[5vh]" style={{ background: w.wall, color: w.ink }}>
      <div className="flex flex-col gap-3 px-[4vw] md:flex-row md:items-end md:justify-between md:gap-10">
        <div><h2 className={`${title} md:max-w-[10em]`}>{w.title}</h2>{w.name && <div className="hidden gap-7 md:flex"><All work={w} className="inline-flex" /><Save id={w.id} /></div>}</div>
        <div className="md:w-[min(42vw,540px)]">
          <p className="m-0 max-w-[32em] text-[17px] leading-snug md:min-h-[2.8em] md:text-xl md:leading-snug">{view === "design" || view === "sheet" ? w.line : view === "set" ? w.about ?? `One design, ${w.set?.length} images: the full set for its Amazon listing.` : `${m.print.join(". ")}.`}</p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 md:mt-5">
            {w.track && <Music track={w.track} />}
            {views.length > 1 && <div role="group" aria-label="Ways to see it" className="flex gap-5">
              {views.map(([v, label]) => <button key={v} type="button" aria-pressed={view === v} onClick={() => (turn && v === "sheet" ? turn() : show(v))} className={`min-h-[44px] whitespace-nowrap border-0 border-b-[3px] border-solid bg-transparent p-0 text-[17px] font-bold text-current ${view === v ? "border-current" : "border-transparent hover:border-current"}`}>{label}</button>)}
            </div>}
            <a href="/#brief" className={pill} style={{ background: w.ink, color: w.wall }}>{m.cta}</a>
            {w.name && <All work={w} className="inline-flex md:hidden" />}
            {w.links?.map(([label, url]) => <a key={url} href={url} target="_blank" rel="noopener" className="inline-flex min-h-[44px] items-center text-[17px] font-bold text-current underline decoration-2 underline-offset-[5px]">{label}</a>)}
          </div>
        </div>
      </div>
      {view === "sheet" ? <div className="min-h-0 flex-1"><Sheet work={w} open={(i) => show("design", i)} /></div> : <div className="relative min-h-0 flex-1">
        <div ref={row} key={view} onScroll={look} tabIndex={0} aria-label={`${w.title}, pictures`} role="region" className="flex h-full snap-x gap-3 overflow-x-auto overflow-y-hidden scroll-smooth px-[4vw] pb-[4vh] [scroll-padding-inline:4vw] [scrollbar-width:none] motion-safe:animate-[show_.4s_ease-out]">
          {columns.map((c) => <div key={shots[c[0]].k} className="flex h-full shrink-0 snap-start flex-col justify-center gap-3" style={W ? { width: wide(c) } : undefined}>
            {c.map((i) => { const s = shots[i]; return <div key={s.k} data-shot={i} className={W ? "w-full" : "h-full max-w-[88vw]"} style={{ aspectRatio: String(shape(s)) }}>{view === "print" ? <PrintSheet shot={s} /> : s.video ? <Film shot={s} /> : s.clip ? <Clip shot={s} /> : <Picture shot={s} className="h-full" />}</div>; })}
          </div>)}
        </div>
        {[-1, 1].filter((d) => more[d < 0 ? 0 : 1]).map((d) => <button key={d} type="button" onClick={() => go(d)} aria-label={d < 0 ? "Earlier pictures" : "More pictures"} className={`absolute top-1/2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full border-0 bg-neutral-950 text-white hover:bg-neutral-700 md:grid ${d < 0 ? "left-3" : "right-3"}`}><svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d={d < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} /></svg></button>)}
      </div>}
    </div>
  );
}

/** The trailer loads only when someone asks to watch it. */
function Film({ shot }: { shot: Work["shots"][number] }) {
  const [play, setPlay] = useState(false);
  if (play) return <Picture shot={shot} className="h-full" />;
  return <button type="button" onClick={() => setPlay(true)} className="grid h-full w-full place-content-center justify-items-center gap-4 border-0 bg-[#0b2b45] text-2xl font-extrabold text-white"><svg viewBox="0 0 24 24" aria-hidden="true" className="h-20 w-20 rounded-full bg-white text-[#0b2b45]" fill="currentColor"><path d="M9.5 7.5v9l7-4.5z" /></svg>Watch the trailer</button>;
}

/** The client's own words, next to the character they paid for. */
function Praise() {
  return (
    <figure className="relative m-0 grid h-full content-center gap-7 overflow-hidden bg-[#ffc845] px-[5vw] text-[#0b2b45] md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-center md:gap-[4vw]">
      <div className="grid justify-items-start gap-6 md:gap-8">
        <p className="m-0 flex items-center gap-3 text-lg font-bold md:text-xl"><span aria-hidden="true" className="flex gap-1">{[0, 1, 2, 3, 4].map((i) => <svg key={i} viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z" /></svg>)}</span>{review.score}</p>
        <blockquote className="m-0 max-w-[18em] text-balance text-[clamp(28px,3.9vw,64px)] font-extrabold leading-[1.08] tracking-[-.035em]">“{review.text}”</blockquote>
        <figcaption className="text-lg font-bold md:text-xl">{review.who}</figcaption>
        <button type="button" onClick={() => openScene("liquid")} className={`${pill} border-0 bg-[#0b2b45] text-[#ffc845]`}>See the book work</button>
      </div>
      <Img src={src("la-joy")} alt="" className="h-[26svh] w-full object-contain md:h-[70vh]" />
    </figure>
  );
}

/** Full-screen scenes. Each one slides over the last as you scroll. */
export default function Reel() {
  const root = useRef<HTMLDivElement>(null);
  // The scene on screen loads first, then the ones either side of it. Nothing is held back until the page is running.
  const [at, setAt] = useState<number | null>(null);
  const [beside, setBeside] = useState(true);
  useEffect(() => {
    const first = root.current!.querySelector<HTMLElement>("[data-scene]")!;
    let last = -1, wait = 0, later = 0;
    const look = () => {
      wait = 0;
      const n = Math.round(scrollY / first.offsetHeight);
      if (n === last) return;
      last = n; setAt(n); setBeside(false);
      clearTimeout(later); later = window.setTimeout(() => setBeside(true), 500);
    };
    const ask = () => { wait ||= window.setTimeout(look, 150); };
    look();
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
    return () => { removeEventListener("scroll", ask); removeEventListener("resize", ask); clearTimeout(wait); clearTimeout(later); };
  }, []);
  // A link to one category opens on it. Going back or refreshing keeps the place the browser remembers.
  useEffect(() => {
    const [nav] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    if (location.hash && nav?.type === "navigate") openScene(location.hash.slice(1), true);
  }, []);
  // Tabbing to something in a covered scene brings that scene to the front.
  const reveal = (e: FocusEvent<HTMLDivElement>) => {
    const el = e.target as HTMLElement, s = el.closest<HTMLElement>("[data-scene]");
    if (!s || el === s || !el.matches(":focus-visible")) return;
    const top = Array.from(root.current!.querySelectorAll("[data-scene]")).indexOf(s) * s.offsetHeight;
    requestAnimationFrame(() => { if (Math.abs(scrollY - top) > 2) scrollTo({ top, behavior: "instant" }); });
  };
  const near = (i: number) => at === null || i === at || (beside && Math.abs(i - at) === 1);
  const split = products.length, place = (w: Work) => { const i = works.indexOf(w); return i + 3 + (fans.length && i >= split ? 1 : 0); };
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const scenes = Array.from(root.current!.querySelectorAll<HTMLElement>("[data-scene]"));
    let frame = 0;
    const draw = () => {
      frame = 0;
      scenes.forEach((s, i) => {
        const next = scenes[i + 1]?.getBoundingClientRect();
        const p = next ? Math.min(1, Math.max(0, 1 - (next.top - s.getBoundingClientRect().top) / next.height)) : 0;
        const el = s.firstElementChild as HTMLElement;
        el.style.transform = p ? `scale(${1 - p * 0.07})` : "";
        el.style.opacity = p ? `${1 - p * 0.55}` : "";
      });
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    addEventListener("scroll", ask, { passive: true });
    return () => { removeEventListener("scroll", ask); cancelAnimationFrame(frame); };
  }, []);
  const scene = "sticky top-[var(--bar)] h-[calc(100svh-var(--bar))] min-h-[560px] overflow-hidden bg-black outline-none";
  const btn = "inline-flex min-h-[54px] items-center rounded-full bg-white px-7 font-bold text-black no-underline hover:bg-neutral-200";
  return (
    <div ref={root} onFocus={reveal} className="bg-black text-white">
      <section tabIndex={-1} data-scene className={scene}>
        <div className="relative h-full">
          <img src={src("sam-gate")} alt="Samurai lined up inside a temple gate" className="absolute inset-0 h-full w-full max-w-none object-cover object-[50%_72%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-black/20" />
          <span className="absolute left-[5vw] top-7 text-2xl font-extrabold tracking-tight md:hidden">Yousaf Studio</span>
          <div className="absolute inset-x-[5vw] bottom-[7vh] grid justify-items-start gap-6">
            <h1 className={`${big} max-w-[12em]`}>{pitch.title}</h1>
            <a href="/#brief" className={btn}>Start a project</a>
          </div>
        </div>
      </section>
      <section tabIndex={-1} data-scene="range" className={scene}><Near.Provider value={near(1)}><Range list={products} title={`${products.length} kinds of product`} line="Twelve designs in each. Pick one to open its catalogue." /></Near.Provider></section>
      <section tabIndex={-1} data-scene="review" className={scene}><Near.Provider value={near(2)}><Praise /></Near.Provider></section>
      {works.map((w) => (
        <Fragment key={w.id}>
          {w === fans[0] && <section tabIndex={-1} data-scene="fan-range" className={scene}><Near.Provider value={near(split + 3)}><Range dark list={fans} title="Fan favorites" line="Anime, superheroes, cartoons and games. Twelve designs on every product." /></Near.Provider></section>}
          <section tabIndex={-1} data-scene={w.id} className={scene}><Near.Provider value={near(place(w))}><Scene work={w} /></Near.Provider></section>
        </Fragment>
      ))}
      <section className="relative bg-white px-[5vw] py-[14vh] text-black">
        <h2 className={big}>What are you launching next?</h2>
        <div className="mb-14 mt-14 grid gap-10 md:grid-cols-3">{services.map(([h, p]) => { const page = pages.find((s) => s.name === h); return <div key={h}><h3 className="text-2xl font-extrabold tracking-tight">{page ? <a href={`/services/${page.slug}`} className="underline decoration-2 underline-offset-4">{h}</a> : h}</h3><p className="mt-2 max-w-[24em] text-lg text-neutral-600">{p}</p></div>; })}</div>
        <a href="/#brief" className={`${btn} !bg-black !text-white`}>Start a project</a>
      </section>
    </div>
  );
}
