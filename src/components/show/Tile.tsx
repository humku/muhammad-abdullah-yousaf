"use client";
import { useEffect, useRef, useState } from "react";
import { ratioOf } from "../themes/Views";
import { web, type Shot, type Work } from "../themes/work";
import { calm } from "./motion";

/** Designs have smaller copies. Other work uses the 1000 pixel copy. */
const small = (w: Work, s: Shot) => (w.name ? `/t/m/${s.k}.webp` : web(s.k));

/** A category that flips through its own designs, like a flip-book: under the pointer, or in the middle of a phone screen. */
export default function Tile({ work: w, open, note, className = "" }: { work: Work; open: (id: string, from?: HTMLElement) => void; note?: string; className?: string }) {
  const face = w.face ?? 0, shots = w.shots.filter((s) => !s.video);
  const ref = useRef<HTMLButtonElement>(null);
  const [on, setOn] = useState(face), [live, setLive] = useState(false);
  const ratio = ratioOf(shots[face]);
  useEffect(() => {
    if (matchMedia("(hover: hover)").matches) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "-42% 0px -42% 0px" });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!live || calm()) { setOn(face); return; }
    let stop = false, i = face, wait = 0;
    // Each picture is ready before it is shown, so the book never flashes.
    const next = async () => {
      i = (i + 1) % shots.length;
      const im = new Image(); im.src = small(w, shots[i]);
      await im.decode().catch(() => {});
      if (stop) return;
      setOn(i); wait = window.setTimeout(next, 330);
    };
    wait = window.setTimeout(next, 90);
    return () => { stop = true; clearTimeout(wait); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live]);
  const s = shots[on] ?? shots[0];
  return (
    <button ref={ref} type="button" onClick={(e) => open(w.id, e.currentTarget.firstElementChild as HTMLElement)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setLive(true); }} onPointerLeave={(e) => { if (e.pointerType === "mouse") setLive(false); }} onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setLive(true); }} onBlur={() => setLive(false)}
      className={`group block w-full cursor-pointer break-inside-avoid border-0 bg-transparent p-0 text-left text-current ${className}`}>
      <span className="relative block overflow-hidden" style={{ aspectRatio: String(ratio), background: s.bg ?? w.wall }}>
        <img src={small(w, s)} alt="" loading="lazy" className={`absolute inset-0 h-full w-full max-w-none object-contain ${s.fit || s.spin ? "p-[5%]" : ""}`} />
        {live && <span aria-hidden="true" className="absolute inset-x-0 bottom-0 flex h-[6px] gap-[2px] bg-black/60">{shots.map((x, i) => <span key={x.k} className="h-full flex-1" style={{ background: i === on ? "#fff" : "transparent" }} />)}</span>}
      </span>
      <span className="mt-2 block text-[17px] font-bold leading-tight tracking-[-.01em] decoration-2 underline-offset-4 group-hover:underline md:text-[20px]">{w.name ?? w.title}</span>
      {note && <span className="mt-1 block text-[16px] leading-snug opacity-80">{note}</span>}
    </button>
  );
}
