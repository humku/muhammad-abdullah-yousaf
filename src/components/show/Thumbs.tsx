"use client";
import { useRef, useState } from "react";
import { web, works } from "../themes/work";
import { calm, useWhileSeen } from "./motion";

const all = works.find((w) => w.id === "thumbnails")!, [done, one, two, ...rest] = all.shots;

/** YouTube thumbnails. Two plain pictures close in and snap into the finished one. */
export default function Thumbs({ open }: { open: (id: string, from?: HTMLElement) => void }) {
  const box = useRef<HTMLDivElement>(null), [made, setMade] = useState(false), first = useRef(true);
  const play = useRef(() => {
    if (!first.current) return;
    first.current = false;
    if (calm()) { setMade(true); return; }
    const t = window.setTimeout(() => setMade(true), 1500);
    return () => { clearTimeout(t); setMade(true); };
  });
  useWhileSeen(box, play.current, "-30%");
  return (
    <section id="thumbnails" data-bar="#d8ff57 #111111" className="grid gap-[5vh] bg-[#d8ff57] px-[4vw] pb-[10vh] pt-[calc(60px+6vh)] text-[#111111]">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
        <h2 className="big lg">Thumbnails that <br />stop the scroll</h2>
        <p className="lead md:max-w-[24em]">{all.line}</p>
      </div>
      <div className="grid gap-5 md:grid-cols-[minmax(0,2.4fr)_minmax(0,1fr)] md:items-end md:gap-8">
        <div ref={box} className="thumb" data-made={made || undefined}>
          <img src={web(one.k)} alt={made ? "" : one.alt} loading="lazy" className="a" /><img src={web(two.k)} alt={made ? "" : two.alt} loading="lazy" className="b" />
          <button type="button" onClick={(e) => open(all.id, e.currentTarget)} aria-label={`${done.alt}, see all the thumbnails`} className="c"><img src={web(done.k)} alt={done.alt} loading="lazy" /></button>
        </div>
        <div className="grid justify-items-start gap-5">
          <p className="lead" aria-live="polite">{made ? "The finished thumbnail: tighter crops, stronger faces, a mugshot and a headline you can read on a phone." : "It starts as two separate pictures."}</p>
          <button type="button" onClick={() => { first.current = false; setMade(!made); }} className="act [--b:#111111] [--c:#d8ff57]"><span>{made ? "Show the two pictures" : "Put them together"}</span></button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">{rest.map((s) => <button key={s.k} type="button" onClick={(e) => open(all.id, e.currentTarget)} aria-label={`${s.alt}, see all the thumbnails`} className="soft group aspect-video cursor-pointer overflow-hidden border-0 bg-black p-0"><img src={web(s.k)} alt={s.alt} loading="lazy" className="block h-full w-full max-w-none object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105" /></button>)}</div>
    </section>
  );
}
