"use client";
import { useContext, useEffect, useRef, useState } from "react";
import { Near } from "./Img";
import { src, type Shot } from "./work";

/** A page is covered once the next one has slid most of the way over it. */
const inView = (el: Element) => {
  const page = el.closest("[data-scene]");
  if (!page) return true;
  const top = page.getBoundingClientRect().top, next = page.nextElementSibling?.getBoundingClientRect().top ?? Infinity;
  return top < innerHeight * 0.6 && next > innerHeight * 0.4;
};
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A still that moves. It loads and plays only while its page is on screen. */
export function Clip({ shot }: { shot: Shot }) {
  const ref = useRef<HTMLVideoElement>(null), near = useContext(Near);
  useEffect(() => {
    const v = ref.current;
    if (!v || calm()) return;
    const check = () => {
      if (!inView(v)) v.pause();
      else if (v.paused) { if (!v.getAttribute("src")) v.src = `/t/motion/${shot.clip}.mp4`; v.play().catch(() => {}); }
    };
    check();
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, [shot.clip]);
  return <video ref={ref} poster={near ? src(shot.k) : undefined} muted loop playsInline preload="none" aria-label={shot.alt} className="block h-full w-full object-cover" />;
}

/** The music for a page. It starts only when asked, and fades out when the page is left. */
export function Music({ track }: { track: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    let fade = 0;
    const to = (level: number, then?: () => void) => {
      clearInterval(fade);
      fade = window.setInterval(() => {
        const left = level - a.volume;
        a.volume = Math.min(1, Math.max(0, Math.abs(left) < 0.05 ? level : a.volume + Math.sign(left) * 0.05));
        if (a.volume === level) { clearInterval(fade); then?.(); }
      }, 40);
    };
    if (!on) { if (!a.paused) to(0, () => a.pause()); return () => clearInterval(fade); }
    a.volume = 0;
    a.play().then(() => to(0.8)).catch(() => setOn(false));
    const leave = () => { if (document.hidden || !inView(a)) setOn(false); };
    addEventListener("scroll", leave, { passive: true });
    document.addEventListener("visibilitychange", leave);
    return () => { clearInterval(fade); removeEventListener("scroll", leave); document.removeEventListener("visibilitychange", leave); };
  }, [on]);
  return (
    <>
      <audio ref={ref} src={track} loop preload="none" />
      <button type="button" aria-pressed={on} onClick={() => setOn(!on)} className="inline-flex min-h-[48px] items-center gap-3 rounded-full border-2 border-solid border-current bg-transparent px-5 text-[17px] font-bold text-current">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z" fill="currentColor" />{on ? <path d="M15.500 9a4.200 4.200 0 010 6M18 6.500a7.800 7.800 0 010 11" /> : <path d="M16 9.500l5 5M21 9.500l-5 5" />}</svg>
        {on ? "Music on" : "Play with music"}
      </button>
    </>
  );
}
