"use client";
import { useEffect, useState, type MouseEvent } from "react";
import { openScene } from "./Range";
import { works } from "./work";

/** Each link opens the first scene of its kind, and stays marked while any of that kind is on screen. */
const links = [
  { label: "Products", to: "range", ids: ["range", "fan-range", ...works.filter((w) => w.name).map((w) => w.id)] },
  { label: "Books", to: "liquid", ids: ["liquid", "people", "published", "arlo", "formatting", "coloring"] },
  { label: "Characters", to: "girl", ids: ["girl", "kids", "monkey", "cat", "cast"] },
];

/** Stays on screen the whole way down the page. */
export default function Bar() {
  const [at, setAt] = useState<string>();
  useEffect(() => {
    const scenes = Array.from(document.querySelectorAll<HTMLElement>("[data-scene]"));
    let wait = 0;
    const look = () => { wait = 0; setAt(scenes[Math.round(scrollY / scenes[0].offsetHeight)]?.dataset.scene); };
    const ask = () => { wait ||= window.setTimeout(look, 150); };
    look();
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask);
    return () => { removeEventListener("scroll", ask); removeEventListener("resize", ask); clearTimeout(wait); };
  }, []);
  const go = (e: MouseEvent, id: string) => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); openScene(id); };
  return (
    <header className="sticky top-0 z-20 flex h-[var(--bar)] items-center justify-between gap-4 bg-black px-[4vw] text-white">
      <a href="/" className="inline-flex min-h-[44px] items-center text-2xl font-extrabold tracking-tight no-underline max-md:hidden">Yousaf Studio</a>
      <nav aria-label="Main" className="flex flex-1 items-center justify-between gap-3 text-base font-bold md:flex-none md:gap-8 md:text-[17px]">
        {links.map((l) => { const here = !!at && l.ids.includes(at); return <a key={l.to} href={`/#${l.to}`} onClick={(e) => go(e, l.to)} aria-current={here ? "true" : undefined} className={`inline-flex min-h-[44px] items-center decoration-2 underline-offset-[6px] hover:underline ${here ? "underline" : "no-underline"}`}>{l.label}</a>; })}
        <a href="/#brief" aria-label="Start a project" className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full bg-[#ffc845] px-5 text-[#0b2b45] no-underline hover:bg-white">Start<span className="max-md:hidden">&nbsp;a project</span></a>
      </nav>
    </header>
  );
}
