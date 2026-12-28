"use client";
import { useRef, useState } from "react";
import Img from "../themes/Img";
import { ratioOf } from "../themes/Views";
import { src, web, works, type Shot } from "../themes/work";
import { calm, useWhileSeen } from "./motion";

const jackets = works.find((w) => w.id === "jackets")!, rabia = works.find((w) => w.id === "rabia")!;

/** The change sweeps across once by itself, then the visitor can drag it back and forth. */
function Wipe({ shot, wide }: { shot: Shot; wide?: boolean }) {
  const file = wide ? src : web;
  const ref = useRef<HTMLDivElement>(null), done = useRef(false), held = useRef(false);
  const [x, setX] = useState(100);
  const sweep = useRef(() => {
    if (done.current) return;
    done.current = true;
    if (calm()) { setX(50); return; }
    let frame = 0; const t0 = performance.now() + 350;
    const run = (now: number) => {
      if (held.current) return;
      const t = Math.min(1, Math.max(0, (now - t0) / 1900)), e = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
      setX(100 - e * 82);
      if (t < 1) frame = requestAnimationFrame(run);
    };
    frame = requestAnimationFrame(run);
    return () => cancelAnimationFrame(frame);
  });
  useWhileSeen(ref, sweep.current, "-30%");
  const tag = "pointer-events-none absolute bottom-0 bg-[#08243a] px-3 py-1.5 text-[16px] font-bold text-white transition-opacity duration-300";
  return (
    <div ref={ref} className="soft relative overflow-hidden focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-4" style={{ aspectRatio: String(ratioOf(shot)) }}>
      <Img src={file(shot.k)} alt={`${shot.alt}, after`} className="absolute inset-0 h-full w-full max-w-none" />
      <Img src={file(shot.before!)} alt={`${shot.alt}, before`} className="absolute inset-0 h-full w-full max-w-none" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }} />
      <span className="pointer-events-none absolute inset-y-0 w-[5px] -translate-x-1/2 bg-white" style={{ left: `${x}%` }} />
      <span className={`${tag} left-0`} style={{ opacity: x > 16 ? 1 : 0 }}>Before</span><span className={`${tag} right-0`} style={{ opacity: x < 84 ? 1 : 0 }}>After</span>
      <input type="range" min={0} max={100} value={x} onChange={(e) => { held.current = true; setX(+e.target.value); }} aria-label={`${shot.alt}: compare before and after`} className="absolute inset-0 m-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
    </div>
  );
}

export default function Before({ open }: { open: (id: string) => void }) {
  return (
    <section id="jackets" data-bar="#a5d4f3 #08243a" className="grid gap-[5vh] bg-[#a5d4f3] px-[4vw] pb-[10vh] pt-[calc(60px+6vh)] text-[#08243a]">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
        <h2 className="big lg">From phone photo <br />to product photo</h2>
        <p className="lead md:max-w-[22em]">{jackets.line}</p>
      </div>
      <div className="grid items-start gap-4 md:grid-cols-[1.35fr_1fr] md:gap-5">
        <Wipe shot={jackets.shots[0]} />
        <div className="grid gap-5"><Wipe shot={jackets.shots[1]} /><div className="grid justify-items-start gap-4 md:pt-2"><a href="/start?for=something-else" className="act [--b:#08243a] [--c:#a5d4f3]"><span>Send us your photos</span></a></div></div>
      </div>
      <div className="mt-[3vh] grid gap-4">
        <Wipe shot={rabia.shots[1]} wide />
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between"><p className="lead">{rabia.line}</p><div className="flex flex-wrap gap-x-7">{rabia.links?.map(([l, u]) => <a key={u} href={u} target="_blank" rel="noopener" className="text">{l}</a>)}<button type="button" onClick={() => open("rabia")} className="text">See all of them</button></div></div>
      </div>
    </section>
  );
}
