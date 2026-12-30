"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Picture from "../themes/Compare";
import { Clip, Music } from "../themes/Motion";
import { ratioOf } from "../themes/Views";
import { made, prints, web, type Shot, type Work } from "../themes/work";
import { calm } from "./motion";
import { startFor } from "./nav";

type View = "all" | "set" | "print";

/** Everything in one category, on its own full screen. It grows out of the tile that was pressed. */
export default function Viewer({ work: w, from, first = "all", close }: { work: Work; from?: DOMRect; first?: View; close: () => void }) {
  const box = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<View>(first), [big, setBig] = useState<number | null>(null);
  const flat = prints[w.id], m = made[w.id];
  const shots = view === "set" && w.set ? w.set : view === "print" && Array.isArray(flat) ? flat : w.shots;
  const views: [View, string][] = [["all", `All ${w.shots.length}`], ...(w.set ? [["set", "Listing set"] as [View, string]] : []), ...(Array.isArray(flat) ? [["print", "Artwork"] as [View, string]] : [])];
  useEffect(() => {
    const d = box.current!;
    if (!d.open) d.showModal();
    if (from && !calm()) d.animate([{ clipPath: `inset(${from.top}px ${innerWidth - from.right}px ${innerHeight - from.bottom}px ${from.left}px)` }, { clipPath: "inset(0)" }], { duration: 620, easing: "cubic-bezier(.7,0,.15,1)" });
  }, [from]);
  return (
    <dialog ref={box} aria-label={w.title} className="open-view" style={{ background: w.wall, color: w.ink, ["--b" as string]: w.ink, ["--c" as string]: w.wall }}
      onCancel={(e) => { e.preventDefault(); if (big !== null) setBig(null); else close(); }}>
      <div className="sticky top-0 z-10 flex h-[60px] items-center justify-between gap-4 px-[4vw]" style={{ background: w.wall }}>
        <div role="group" aria-label="Ways to see it" className="flex gap-5">{views.map(([v, label]) => <button key={v} type="button" aria-pressed={view === v} onClick={() => { setView(v); setBig(null); }} className={`min-h-[44px] cursor-pointer whitespace-nowrap border-0 bg-transparent p-0 text-[17px] font-bold text-current decoration-[3px] underline-offset-[7px] hover:underline ${view === v ? "underline" : ""}`}>{label}</button>)}</div>
        <button type="button" onClick={close} className="act !min-h-[44px] !px-4 !text-[16px]"><span>Close</span></button>
      </div>
      <div className="px-[4vw] pb-[8vh] pt-[3vh]">
        <div className="mb-[5vh] grid gap-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-end md:gap-[4vw]">
          <h2 className="big lg">{w.title}</h2>
          <div className="grid gap-5"><p className="lead">{view === "set" ? w.about ?? `One design, ${w.set?.length} images: the full set for its Amazon listing.` : w.line}</p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-2">
              <a href={startFor(w)} className="act"><span>{m.cta}</span></a>
              {w.track && <Music track={w.track} />}
              {w.name && <a href={`/t/catalogue/${w.id}.jpg`} download={`abdullah-graphics-${w.id}.jpg`} className="text">Save catalogue</a>}
              {w.links?.map(([label, url]) => <a key={url} href={url} target="_blank" rel="noopener" className="text">{label}</a>)}
            </div>
          </div>
        </div>
        <Grid key={view} shots={shots} small={view === "all" && !!w.name} pick={setBig} />
      </div>
      {big !== null && <Look work={w} shots={shots} at={big} set={setBig} />}
    </dialog>
  );
}

const pictureOf = (s: Shot, small?: boolean) => (s.spin ? `/t/w/spin-${s.spin}.webp` : small ? `/t/m/${s.k}.webp` : web(s.k));

/** Every picture in its own shape. Pressing one asks for the large view. */
export function Grid({ shots, small, pick }: { shots: Shot[]; small?: boolean; pick: (i: number) => void }) {
  const mean = shots.reduce((n, s) => n + ratioOf(s), 0) / shots.length;
  const cols = shots.length <= 3 ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : mean > 1.5 ? "grid-cols-1 md:grid-cols-2" : mean < 0.5 ? "grid-cols-3 md:grid-cols-6" : "grid-cols-2 md:grid-cols-3 xl:grid-cols-4";
  return (
      <div className={`fresh grid items-center gap-3 md:gap-5 ${cols} ${cols.startsWith("grid-cols-2") && shots.length % 2 && !shots.some((s) => s.video) ? "max-md:[&>:first-child]:col-span-2" : ""}`}>
        {shots.map((s, i) => <button key={s.k} type="button" onClick={() => pick(i)} aria-label={`${s.alt}, see it larger`} className={`soft group relative block w-full cursor-zoom-in overflow-hidden border-0 p-0 ${s.video ? "col-span-2" : ""}`} style={{ aspectRatio: String(ratioOf(s)), background: s.bg ?? "transparent" }}>
          <img src={pictureOf(s, small)} alt={s.alt} loading="lazy" className={`h-full w-full max-w-none object-contain transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.035] ${s.fit || s.spin ? "p-[4%]" : ""}`} />
          {s.video && <svg viewBox="0 0 24 24" aria-hidden="true" className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 bg-black text-white" fill="currentColor"><path d="M9 7v10l8-5z" /></svg>}
        </button>)}
      </div>
  );
}

/** One picture, as large as the screen allows, with arrow keys for the next. It has to sit inside an open dialog. */
export function Look({ work: w, shots, at, set }: { work: Work; shots: Shot[]; at: number; set: (i: number | null) => void }) {
  const shot = shots[at];
  const go = useCallback((d: number) => set((at + d + shots.length) % shots.length), [at, set, shots.length]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if ((e.target as HTMLElement).tagName === "INPUT") return; if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    addEventListener("keydown", key); return () => removeEventListener("keydown", key);
  }, [go]);
  return (
      <div className="fixed inset-0 z-20 grid grid-rows-[60px_minmax(0,1fr)_auto]" style={{ background: shot.bg && !shot.fit ? shot.bg : w.wall, color: shot.ink ?? w.ink, ["--b" as string]: shot.ink ?? w.ink, ["--c" as string]: shot.bg ?? w.wall }}>
        <div className="flex items-center justify-between px-[4vw] text-[17px] font-bold"><span>{at + 1} of {shots.length}</span><button type="button" autoFocus onClick={() => set(null)} className="act !min-h-[44px] !px-4 !text-[16px]"><span>Back to all</span></button></div>
        <div key={shot.k} className="pop relative mx-[4vw] min-h-0">{shot.clip ? <div className="mx-auto h-full w-fit"><Clip shot={shot} /></div> : shot.before ? <div className="grid h-full place-items-center"><div className="w-full max-w-[calc((100dvh-150px)*var(--r))]" style={{ aspectRatio: String(ratioOf(shot)), ["--r" as string]: ratioOf(shot) }}><Picture shot={shot} className="h-full" /></div></div> : <Picture shot={{ ...shot, bg: "transparent" }} className="h-full" />}</div>
        <div className="flex min-h-[76px] items-center justify-between gap-4 px-[4vw]"><button type="button" onClick={() => go(-1)} className="text">Previous</button><p className="m-0 text-center text-[16px] max-md:hidden">{shot.alt}</p><button type="button" onClick={() => go(1)} className="text">Next</button></div>
      </div>
  );
}
