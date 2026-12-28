"use client";
import { useRef, useState } from "react";
import { Music } from "../themes/Motion";
import { web, works } from "../themes/work";
import { calm, useWhileSeen } from "./motion";

const w = works.find((x) => x.id === "motion")!;

/** Six loops side by side. The one being looked at takes the room. */
export default function Moving() {
  const root = useRef<HTMLElement>(null), [on, setOn] = useState(2), [near, setNear] = useState(false);
  const come = useRef(() => setNear(true));
  useWhileSeen(root, come.current, "60%");
  const play = useRef(() => {
    const all = Array.from(root.current!.querySelectorAll("video"));
    all.forEach((v) => { if (!v.getAttribute("src")) v.src = v.dataset.src!; if (!calm()) v.play().catch(() => {}); });
    return () => all.forEach((v) => v.pause());
  });
  useWhileSeen(root, play.current, "0px");
  return (
    <section ref={root} id="motion" data-bar="#cbb7ff #24124f" className="grid min-h-[100svh] grid-rows-[auto_minmax(0,1fr)] gap-[3vh] bg-[#cbb7ff] pt-[calc(60px+3vh)] text-[#24124f]">
      <div className="flex flex-col gap-4 px-[4vw] md:flex-row md:items-end md:justify-between md:gap-10">
        <h2 className="big lg">Pictures that move</h2>
        <div className="grid justify-items-start gap-4 md:max-w-[24em]"><p className="lead">{w.line}</p><Music track={w.track!} /></div>
      </div>
      <div className="strips flex min-h-[62svh] gap-[3px] max-md:grid max-md:grid-cols-2 max-md:gap-[3px]">
        {w.shots.map((s, i) => <button key={s.k} type="button" data-on={on === i} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)} aria-label={s.alt} className="relative min-w-0 cursor-pointer overflow-hidden border-0 bg-black p-0 max-md:aspect-[9/16]"><video data-src={`/t/motion/${s.clip}.mp4`} poster={near ? web(s.k) : undefined} muted loop playsInline preload="none" className="absolute inset-0 h-full w-full object-cover" /></button>)}
      </div>
    </section>
  );
}
