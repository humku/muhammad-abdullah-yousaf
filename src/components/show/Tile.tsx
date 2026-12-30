"use client";
import Link from "next/link";
import type { Ref } from "react";
import { ratioOf } from "../themes/Views";
import { web, type Shot, type Work } from "../themes/work";
import { pageOf } from "./nav";
import { useFlip } from "./useFlip";

/** Designs have smaller copies. Other work uses the 1000 pixel copy. */
export const small = (w: Work, s: Shot) => (w.name ? `/t/m/${s.k}.webp` : web(s.k));

/** One category, flipping through its own designs. Products lead to their own page, other work opens on top of this one. */
export default function Tile({ work: w, open, note, className = "" }: { work: Work; open?: (id: string, from?: HTMLElement) => void; note?: string; className?: string }) {
  const face = w.face ?? 0, shots = w.shots.filter((s) => !s.video);
  const { ref, on, live, hold } = useFlip(shots.map((s) => small(w, s)), face);
  const ratio = ratioOf(shots[face]);
  const s = shots[on] ?? shots[0];
  const look = `group block w-full cursor-pointer break-inside-avoid border-0 bg-transparent p-0 text-left text-current no-underline ${className}`;
  const inside = <>
    <span className="soft relative block overflow-hidden" style={{ aspectRatio: String(ratio), background: s.bg ?? w.wall }}>
      <img src={small(w, s)} alt={s.alt} loading="lazy" className={`absolute inset-0 h-full w-full max-w-none object-contain ${s.fit || s.spin ? "p-[5%]" : ""}`} />
      {live && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-[6px] gap-[2px] bg-black/60">{shots.map((x, i) => <span key={x.k} className="h-full flex-1" style={{ background: i === on ? "#fff" : "transparent" }} />)}</span>}
    </span>
    <span className="price"><span className="decoration-2 underline-offset-4 group-hover:underline">{w.name ?? w.title}</span><i aria-hidden="true" /><small>{shots.length}</small></span>
    {note && <span className="mt-1 block text-[16px] leading-snug opacity-80">{note}</span>}
  </>;
  if (w.name) return <Link ref={ref as Ref<HTMLAnchorElement>} href={pageOf(w)} prefetch={false} className={look} {...hold}>{inside}</Link>;
  return <button ref={ref as Ref<HTMLButtonElement>} type="button" onClick={(e) => open?.(w.id, e.currentTarget.firstElementChild as HTMLElement)} className={look} {...hold}>{inside}</button>;
}
