"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { fans, products } from "../themes/work";
import { calm, useWhileSeen } from "./motion";

/** Every category, with one design and the pictures its listing needs. */
const all = [...products, ...fans].filter((w) => w.set).map((w) => ({ ...w, pics: w.set!.slice(0, 10) }));
const file = (k: string) => `/t/m/${k}.webp`;
const ready = (i: number) => Promise.all(all[i].pics.map((s) => { const im = new Image(); im.src = file(s.k); return im.decode().catch(() => {}); }));
const useLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** The blanket's trick for every product: the main picture fills the stage, shrinks into place and deals out the rest. Then the next product comes. */
export default function Sets({ open }: { open: (id: string, el?: HTMLElement, view?: "set") => void }) {
  const root = useRef<HTMLElement>(null), wall = useRef<HTMLDivElement>(null), names = useRef<HTMLDivElement>(null), turn = useRef(0);
  const [on, setOn] = useState(0), [near, setNear] = useState(false), [seen, setSeen] = useState(false), [play, setPlay] = useState(true);
  const come = useRef(() => setNear(true)), look = useRef(() => { setSeen(true); return () => setSeen(false); });
  useWhileSeen(root, come.current, "100%");
  useWhileSeen(root, look.current, "-35%");
  useEffect(() => { if (calm()) setPlay(false); }, []);
  const w = all[on], n = w.pics.length;

  /** The next product appears only when all of its pictures are here. */
  const go = useCallback(async (i: number) => {
    const mine = ++turn.current, to = (i + all.length) % all.length;
    await ready(to);
    if (mine === turn.current) setOn(to);
  }, []);
  const pick = (i: number) => { setPlay(false); go(i); };

  // Full rows with straight edges and no gaps. Rows with fewer pictures come first, so those are larger.
  const place = useCallback(() => {
    const box = wall.current!, W = box.clientWidth, H = box.clientHeight, gap = W < 700 ? 8 : 12;
    let best = { area: 0, wide: 0, high: 0, rows: [n] };
    for (let r = 1; r <= n; r++) {
      const few = Math.floor(n / r), more = n % r, rows = Array.from({ length: r }, (_, k) => few + (k >= r - more ? 1 : 0));
      const high = (w: number) => rows.reduce((h, c) => h + (w - gap * (c - 1)) / c, gap * (r - 1));
      let wide = W; for (let k = 0; k < 24 && high(wide) > H; k++) wide -= Math.max(0.5, (high(wide) - H) * 0.7);
      if (wide > 0 && high(wide) <= H + 1 && wide * high(wide) > best.area) best = { area: wide * high(wide), wide, high: high(wide), rows };
    }
    const spot: { x: number; y: number; size: number }[] = []; let y = (H - best.high) / 2;
    best.rows.forEach((c) => { const size = (best.wide - gap * (c - 1)) / c; for (let k = 0; k < c; k++) spot.push({ x: (W - best.wide) / 2 + k * (size + gap), y, size }); y += size + gap; });
    return (Array.from(box.children) as HTMLElement[]).map((el, i) => {
      const { x, y, size } = spot[i];
      el.style.width = el.style.height = `${size}px`; el.style.left = `${x}px`; el.style.top = `${y}px`;
      return { el, x, y, size, W, H };
    });
  }, [n]);

  useLayout(() => {
    if (!near) return;
    const cells = place(), ro = new ResizeObserver(() => { place(); });
    ro.observe(wall.current!);
    if (!calm() && seen) {
      const f = cells[0], big = Math.min(f.W, f.H) / f.size;
      cells.forEach(({ el, x, y, size }, i) => {
        if (!i) el.animate([
          { transform: `translate(${f.W / 2 - x - f.size / 2}px, ${f.H / 2 - y - f.size / 2}px) scale(${big * 0.92})`, opacity: 0 },
          { transform: `translate(${f.W / 2 - x - f.size / 2}px, ${f.H / 2 - y - f.size / 2}px) scale(${big})`, opacity: 1, offset: 0.16, easing: "linear" },
          { transform: `translate(${f.W / 2 - x - f.size / 2}px, ${f.H / 2 - y - f.size / 2}px) scale(${big})`, opacity: 1, offset: 0.52, easing: "cubic-bezier(.7,0,.15,1)" },
          { transform: "none", opacity: 1 }], { duration: 3600 });
        else el.animate([
          { transform: `translate(${f.x + f.size / 2 - x - size / 2}px, ${f.y + f.size / 2 - y - size / 2}px) rotate(${i % 2 ? 9 : -9}deg)`, opacity: 0 },
          { transform: `translate(${f.x + f.size / 2 - x - size / 2}px, ${f.y + f.size / 2 - y - size / 2}px) rotate(${i % 2 ? 9 : -9}deg)`, opacity: 1, offset: 0.01 },
          { transform: "none", opacity: 1 }], { duration: 850, delay: 3300 + i * 150, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" });
      });
    }
    return () => { ro.disconnect(); cells.forEach(({ el }) => el.getAnimations().forEach((a) => a.cancel())); };
  }, [on, near, seen, place]);

  useEffect(() => {
    dispatchEvent(new Event("bar"));
    const row = names.current!, b = row.children[on] as HTMLElement;
    row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: calm() ? "instant" : "smooth" });
  }, [on]);
  useEffect(() => {
    if (!seen || !play) return;
    const soon = window.setTimeout(() => ready((on + 1) % all.length), 5200), t = window.setTimeout(() => go(on + 1), 4150 + n * 150 + 6500);
    return () => { clearTimeout(soon); clearTimeout(t); turn.current++; };
  }, [on, seen, play, n, go]);

  const key = "grid h-11 w-11 shrink-0 cursor-pointer place-items-center border-2 border-solid border-current bg-transparent p-0 text-current";
  const icon = (d: string) => <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3"><path d={d} /></svg>;
  return (
    <section ref={root} id="sets" data-bar={`${w.wall} ${w.ink}`} aria-label="A full listing set for every product" className="grid h-[100svh] min-h-[600px] grid-rows-[auto_minmax(0,1fr)_auto] gap-[2.4vh] overflow-hidden pb-[2.5vh] pt-[calc(60px+2.5vh)] transition-colors duration-700" style={{ background: w.wall, color: w.ink }}>
      <div className="flex items-end justify-between gap-5 px-[4vw]">
        <div className="min-w-0"><h2 className="big text-[clamp(34px,min(4.8vw,9svh),80px)]">{w.name}</h2><p className="lead mt-2">One design, {n} listing images</p></div>
        <div className="flex gap-2">
          <button type="button" onClick={() => pick(on - 1)} aria-label="Previous product" className={`${key} max-md:hidden`}>{icon("M15 5l-7 7 7 7")}</button>
          <button type="button" onClick={() => setPlay(!play)} aria-label={play ? "Pause the slideshow" : "Play the slideshow"} className={key}>{icon(play ? "M8 5v14M16 5v14" : "M8 5l10 7-10 7z")}</button>
          <button type="button" onClick={() => pick(on + 1)} aria-label="Next product" className={`${key} max-md:hidden`}>{icon("M9 5l7 7-7 7")}</button>
        </div>
      </div>
      <div className="min-h-0 px-[4vw]"><div ref={wall} className="relative h-full">
        {near && w.pics.map((s, i) => <button key={s.k} type="button" onClick={(e) => { setPlay(false); open(w.id, e.currentTarget, "set"); }} aria-label={`${s.alt}, see the full set`} className="soft absolute cursor-pointer overflow-hidden border-0 bg-white p-0" style={{ zIndex: 20 - i }}><img src={file(s.k)} alt={s.alt} className="block h-full w-full max-w-none object-contain" /></button>)}
      </div></div>
      <div ref={names} role="group" aria-label="Choose a product" className="names relative flex gap-7 overflow-x-auto pl-[4vw] pr-[max(4vw,108px)]">{all.map((x, i) => <button key={x.id} type="button" aria-pressed={i === on} onClick={() => pick(i)} className={`min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap border-0 bg-transparent p-0 text-[17px] font-bold text-current decoration-[3px] underline-offset-[7px] hover:underline md:text-[19px] ${i === on ? "underline" : ""}`}>{x.name}</button>)}</div>
    </section>
  );
}
