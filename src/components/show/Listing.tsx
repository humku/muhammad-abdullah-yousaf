"use client";
import { useCallback, useEffect, useRef } from "react";
import Img from "../themes/Img";
import { products, web } from "../themes/work";
import { calm, clamp, step, useProgress } from "./motion";

const all = products.find((p) => p.id === "blankets")!.set!;
/** The second main picture is nearly the same as the first, so it goes last. */
const set = [all[0], ...all.slice(2), all[1]];

/** One flat artwork fills the screen, shrinks onto the blanket, and deals out every picture its listing needs. */
export default function Listing() {
  const root = useRef<HTMLElement>(null), wall = useRef<HTMLDivElement>(null), art = useRef<HTMLDivElement>(null), one = useRef<HTMLDivElement>(null), ten = useRef<HTMLDivElement>(null);
  const spot = useRef<{ x: number; y: number }[]>([]), p0 = useRef(0);

  const draw = useCallback((p: number) => {
    p0.current = p;
    const box = wall.current!, cells = Array.from(box.children) as HTMLElement[], a = art.current!;
    if (!spot.current.length) return;
    const shrink = clamp((p - 0.04) / 0.4), e = shrink * shrink * (3 - 2 * shrink);
    const first = spot.current[0], cell = cells[0].offsetWidth, stage = a.parentElement!;
    // The artwork ends exactly over the blanket in the first picture.
    const endW = cell * 0.7, endX = first.x, endY = first.y - cell * 0.005;
    const startW = Math.max(stage.clientWidth, stage.clientHeight * 0.8), w = Math.exp(Math.log(startW) * (1 - e) + Math.log(endW) * e);
    const back = clamp((startW - w) / (startW - endW));
    a.style.transform = `translate(-50%, -50%) translate(${endX * back ** 4}px, ${endY * back ** 2}px) scale(${w / 900})`;
    a.style.opacity = String(1 - clamp((p - 0.44) / 0.05));
    cells.forEach((c, i) => {
      if (!i) { c.style.opacity = String(clamp((p - 0.41) / 0.03)); return; }
      const t = step(p, 0.45 + i * 0.032, 0.6 + i * 0.032), to = spot.current[i];
      c.style.opacity = p > 0.45 + i * 0.032 ? "1" : "0";
      c.style.transform = `translate(${(first.x - to.x) * (1 - t)}px, ${(first.y - to.y) * (1 - t)}px) rotate(${(1 - t) * (i % 2 ? 9 : -9)}deg)`;
      c.style.zIndex = String(20 - i);
    });
    one.current!.style.opacity = String(1 - clamp((p - 0.3) / 0.08)); 
    ten.current!.style.opacity = String(clamp((p - 0.4) / 0.08));
  }, []);

  useEffect(() => {
    const measure = () => {
      if (!wall.current || !art.current) return; // the visitor has just gone to another page
      const box = wall.current, stage = art.current.parentElement!;
      spot.current = (Array.from(box.children) as HTMLElement[]).map((c) => ({ x: box.offsetLeft + c.offsetLeft + c.offsetWidth / 2 - stage.clientWidth / 2, y: box.offsetTop + c.offsetTop + c.offsetHeight / 2 - stage.clientHeight / 2 }));
      draw(calm() ? 1 : p0.current);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wall.current!); ro.observe(root.current!);
    return () => ro.disconnect();
  }, [draw]);
  useProgress(root, "pin", draw);

  return (
    <section ref={root} id="listing" data-bar="#a9d8ff #0a2748" className="h-[380vh] bg-[#a9d8ff] text-[#0a2748] motion-reduce:h-auto">
      <div className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden">
        <div className="absolute inset-x-[4vw] top-[calc(60px+3vh)] h-[26svh] md:h-[27svh]">
          <div ref={ten} className="flex h-full flex-col gap-3 opacity-0 md:gap-4 md:justify-between md:flex-row md:items-end md:pb-[3vh]">
            <h2 className="big lg">Becomes ten <br />listing images</h2>
            <p className="lead max-md:!text-[17px] max-md:!leading-snug md:max-w-[22em]">Main picture, sizes, uses, close-ups and real rooms, all made from the same file. Every product here has a set like this.</p>
          </div>
        </div>
        <div ref={wall} className="absolute inset-x-[4vw] bottom-[3vh] top-[calc(60px+30svh)] grid content-center justify-center gap-2 [--c:5] [grid-template-columns:repeat(12,calc((min(92vw,calc((66svh-60px)*1.05-18px))-88px)/12))] md:gap-3 md:[grid-template-columns:repeat(var(--c),min(calc((92vw-48px)/5),calc((67svh-60px)/2-12px)))]">
          {set.map((s, i) => <div key={s.k} className={`soft relative aspect-square bg-white opacity-0 ${i > 2 && i < 7 ? "max-md:col-span-3" : "max-md:col-span-4"}`}><Img src={`/t/m/${s.k}.webp`} alt={s.alt} className="absolute inset-0 h-full w-full object-contain" /></div>)}
        </div>
        <div ref={art} className="absolute left-1/2 top-1/2 z-30 h-[1127px] w-[900px] max-w-none [transform:translate(-50%,-50%)_scale(1.7)]"><img src={web("art-octopus")} alt="Vintage octopus artwork" loading="lazy" className="h-full w-full max-w-none" /></div>
        <div ref={one} className="pointer-events-none absolute bottom-[5vh] left-[4vw] z-40"><p className="big lg w-fit bg-[var(--tint,#a9d8ff)] px-[.18em] pb-[.12em] pt-[.08em]">One artwork</p></div>
      </div>
    </section>
  );
}
