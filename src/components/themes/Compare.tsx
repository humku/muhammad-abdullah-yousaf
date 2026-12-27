"use client";
import { useState } from "react";
import Spin from "./Spin";
import { src, type Shot } from "./work";

/** A picture, or a before and after slider when the shot has a "before". */
export default function Picture({ shot, className = "" }: { shot: Shot; className?: string }) {
  const [x, setX] = useState(50);
  const img = `absolute inset-0 h-full w-full max-w-none ${shot.fit ? "object-contain" : "object-cover"}`;
  const box = `relative overflow-hidden ${className}`;
  if (shot.spin) return <div className={box} style={{ background: shot.bg }}><Spin key={shot.spin} id={shot.spin} alt={shot.alt} /></div>;
  if (shot.video) return (
    <div className={`${box} grid place-items-center`} style={{ background: shot.bg }}>
      <iframe className="aspect-video max-h-full w-full border-0" src={`https://www.youtube-nocookie.com/embed/${shot.video}?autoplay=1&rel=0`} title={shot.alt} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
    </div>
  );
  if (!shot.before) return <div className={box} style={{ background: shot.bg }}><img key={shot.k} className={`${img} ${shot.fit ? "p-[4%]" : ""} motion-safe:animate-[show_.4s_ease-out]`} style={{ objectPosition: shot.pos }} src={src(shot.k)} alt={shot.alt} loading="lazy" /></div>;
  const tag = "pointer-events-none absolute bottom-4 rounded-full bg-neutral-950 px-3 py-1 text-[15px] font-semibold text-white";
  return (
    <div className={`${box} focus-within:outline focus-within:outline-[3px] focus-within:outline-offset-4`}>
      <img className={img} src={src(shot.k)} alt={`${shot.alt}, after`} />
      <img className={img} style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }} src={src(shot.before)} alt={`${shot.alt}, before`} />
      <span className="pointer-events-none absolute inset-y-0 w-[3px] -translate-x-1/2 bg-white" style={{ left: `${x}%` }}>
        <svg viewBox="0 0 48 48" aria-hidden="true" className="absolute left-1/2 top-1/2 h-12 w-12 max-w-none -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-lg" fill="none" stroke="#121212" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M19 17l-7 7 7 7M29 17l7 7-7 7" /></svg>
      </span>
      <span className={`${tag} left-4`}>Before</span><span className={`${tag} right-4`}>After</span>
      <input type="range" min={0} max={100} value={x} onChange={(e) => setX(+e.target.value)} aria-label="Compare before and after" className="absolute inset-0 m-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
    </div>
  );
}

/** Small pictures that swap the big one. */
export function Thumbs({ shots, on, pick, className = "" }: { shots: Shot[]; on: number; pick: (i: number) => void; className?: string }) {
  if (shots.length < 2) return null;
  return (
    <div className={`flex gap-2 ${shots.length > 8 ? "max-w-[352px] flex-wrap" : shots.length > 6 ? "max-w-[232px] flex-wrap md:max-w-none md:flex-nowrap" : ""} ${className}`}>
      {shots.map((s, i) => (
        <button key={s.k} type="button" onClick={() => pick(i)} aria-label={s.alt} aria-pressed={on === i}
          className={`relative aspect-square ${shots.length > 8 ? "w-[44px] md:w-[50px]" : shots.length > 6 ? "w-[52px] md:w-full" : "w-full"} max-w-[60px] overflow-hidden border-2 border-solid bg-transparent p-0 transition-opacity ${on === i ? "border-current opacity-100" : "border-transparent opacity-60 hover:opacity-100"}`}>
          <img src={`/t/s/${s.k}.webp`} alt="" loading="lazy" className="h-full w-full object-cover" />
          {s.video && <svg viewBox="0 0 24 24" aria-hidden="true" className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-950 text-white" fill="currentColor"><path d="M9.5 7.5v9l7-4.5z" /></svg>}
        </button>
      ))}
    </div>
  );
}
