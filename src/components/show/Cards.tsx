"use client";
import { useCallback, useRef, type PointerEvent } from "react";
import Img from "../themes/Img";
import { web, works } from "../themes/work";
import { step, useProgress } from "./motion";

const w = works.find((x) => x.id === "dark")!;
const order = [0, 2, 3, 4, 1].map((i) => w.shots[i]);

/** A hand of cards. It fans out as it arrives, and each card tilts under the pointer. */
export default function Cards({ open }: { open: (id: string) => void }) {
  const root = useRef<HTMLElement>(null), fan = useRef<HTMLDivElement>(null);
  const draw = useCallback((p: number) => fan.current!.style.setProperty("--p", String(step(p, 0.45, 1))), []);
  useProgress(root, "enter", draw);
  const tilt = (e: PointerEvent<HTMLElement>) => { const r = e.currentTarget.getBoundingClientRect(), c = e.currentTarget.firstElementChild as HTMLElement; c.style.setProperty("--x", ((e.clientX - r.left) / r.width - 0.5).toFixed(3)); c.style.setProperty("--y", ((e.clientY - r.top) / r.height - 0.5).toFixed(3)); };
  const rest = (e: PointerEvent<HTMLElement>) => { const c = e.currentTarget.firstElementChild as HTMLElement; c.style.setProperty("--x", "0"); c.style.setProperty("--y", "0"); };
  return (
    <section ref={root} id="cards" data-bar="#0c1214 #d8eef0" className="grid min-h-[100svh] content-between gap-[5vh] overflow-hidden bg-[#0c1214] px-[4vw] pb-[7vh] pt-[calc(60px+4vh)] text-[#d8eef0]">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10"><h2 className="big lg">Horror and fantasy</h2><p className="lead md:max-w-[22em]">{w.line}</p></div>
      <div ref={fan} className="fan relative mx-auto h-[69vw] w-[46vw] [--gap:20%] md:h-[min(54svh,40vw)] md:w-[min(36svh,26.6vw)] md:[--gap:64%]">
        {order.map((s, i) => <button key={s.k} type="button" onClick={() => open("dark")} onPointerMove={tilt} onPointerLeave={rest} aria-label={`${s.alt}, see it larger`} className="absolute inset-0 cursor-pointer border-0 bg-transparent p-0" style={{ ["--i" as string]: i }}><span className="card relative block h-full w-full overflow-hidden rounded-[10px] bg-black shadow-[0_24px_50px_-14px_rgb(0_0_0/.8)]"><Img src={web(s.k)} alt={s.alt} className="h-full w-full max-w-none object-cover" /></span></button>)}
      </div>
      <div><a href="/start?for=consistent-characters-and-consulting" className="act [--b:#d8eef0] [--c:#0c1214]"><span>Start your world</span></a></div>
    </section>
  );
}
