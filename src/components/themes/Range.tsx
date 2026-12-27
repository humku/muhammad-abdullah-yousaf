"use client";
import { useEffect, useRef, useState } from "react";
import Img from "./Img";
import { ratioOf } from "./Views";
import { type Shot, type Work } from "./work";

/** Scenes are sticky, so a scene is found by its place in the page and not by its position. */
export const openScene = (id: string) => {
  const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
  const n = scenes.findIndex((s) => s.dataset.scene === id);
  if (n > 0) scrollTo({ top: n * scenes[n].offsetHeight, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
};
/** Lighter copies for the grids. The full picture loads when one is opened. */
const flat = (s: Shot) => ({ src: `/t/g/${s.k}.webp`, srcSet: `/t/g/${s.k}.webp ${Math.round(Math.min(340, 900 * ratioOf(s)))}w, /t/m/${s.k}.webp ${Math.round(Math.min(620, 900 * ratioOf(s)))}w` });

/** Every design in a category at once. The columns are chosen so each picture is as large as it can be without cropping. */
export function Sheet({ work: w, open }: { work: Work; open: (i: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ cols: 4, wide: 0, shape: 1 });
  const ratio = ratioOf(w.shots[0]), n = w.shots.length, give = w.give ?? 1;
  useEffect(() => {
    const measure = () => {
      const el = box.current;
      if (!el) return;
      const gap = 10, W = el.clientWidth, H = el.clientHeight;
      const layouts = [2, 3, 4, 6].map((cols) => {
        const rows = Math.ceil(n / cols), cw = (W - gap * (cols - 1)) / cols, ch = (H - gap * (rows - 1)) / rows;
        const shape = Math.min(ratio * give, Math.max(ratio / give, cw / ch));
        const wide = Math.floor(Math.min(cw, ch * shape));
        // Large pictures come first, but a layout that leaves wide gaps between them loses out.
        return { cols, wide, shape, score: ((wide * wide) / shape) * (0.4 + (0.6 * wide) / cw) };
      });
      setFit(layouts.sort((a, b) => b.score - a.score)[0]);
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(box.current!);
    return () => watch.disconnect();
  }, [ratio, n, give]);
  return (
    <div className="h-full px-[4vw] pb-[3vh]">
      <div ref={box} className="grid h-full content-start justify-between gap-y-[10px]" style={{ gridTemplateColumns: `repeat(${fit.cols}, ${fit.wide}px)` }}>
        {w.shots.map((s, i) => (
          <button key={s.k} type="button" onClick={() => open(i)} aria-label={`${s.alt}, see it larger`} className="group overflow-hidden border-0 bg-transparent p-0 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-current" style={{ aspectRatio: String(fit.shape) }}>
            <Img {...flat(s)} sizes={fit.wide > 1 ? `${fit.wide}px` : "200px"} alt="" className="block h-full w-full max-w-none object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.04]" style={{ objectPosition: s.pos }} />
          </button>
        ))}
      </div>
    </div>
  );
}

/** The whole range on one page: each category once, with a way in. */
export default function Range({ list, title, line, dark }: { list: Work[]; title: string; line: string; dark?: boolean }) {
  return (
    <div className={`flex h-full flex-col gap-4  px-[4vw] pb-[3vh] pt-[3.5vh] md:gap-[3vh] md:pt-[5vh] ${dark ? "bg-[#15101f] text-[#ffe9d6]" : "bg-[#f4efe4] text-[#1b1710]"}`}>
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between md:gap-10">
        <h2 className="m-0 text-balance text-[clamp(32px,4.6vw,80px)] font-extrabold leading-[.95] tracking-[-.045em] md:[@media(max-height:700px)]:text-[44px]">{title}</h2>
        <p className="m-0 max-w-[26em] text-[17px] leading-snug md:text-xl">{line}</p>
      </div>
      <nav aria-label={title} className={`grid min-h-0 flex-1 gap-1.5 [grid-auto-rows:minmax(0,1fr)] md:gap-3 ${list.length > 9 ? "grid-cols-4 lg:grid-cols-8" : "grid-cols-2 md:grid-cols-3"}`}>
        {list.map((w) => (
          <button key={w.id} type="button" onClick={() => openScene(w.id)} className="group flex min-h-0 flex-col gap-1.5 border-0 bg-transparent p-0 text-left text-current">
            <span className="relative block min-h-0 w-full flex-1 overflow-hidden" style={{ background: w.wall }}><Img {...flat(w.shots[w.face ?? 0])} sizes={list.length > 9 ? "(min-width: 1024px) 13vw, 25vw" : "(min-width: 768px) 32vw, 48vw"} alt="" className={`absolute inset-0 h-full w-full max-w-none transition-transform duration-300 motion-safe:group-hover:scale-[1.04] ${w.whole || w.shots[0].spin ? "object-contain p-[6%]" : "object-cover"}`} /></span>
            <span className="text-[13px] font-bold leading-tight group-hover:underline md:text-[17px]">{w.name}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
