"use client";
import Logo from "../site/Logo";
import { site } from "../site/studio";
import { useEffect, useRef, useState } from "react";

const links = [["Products", "range"], ["Characters", "girl"], ["Books", "books"]] as const;

/** Takes the colours of the section behind it. Sections say theirs in data-bar as "background ink". */
export default function Bar() {
  const ref = useRef<HTMLElement>(null);
  const [here, setHere] = useState<string>();
  useEffect(() => {
    let frame = 0;
    const look = () => {
      frame = 0;
      const all = Array.from(document.querySelectorAll<HTMLElement>("[data-bar]")).filter((s) => s.getBoundingClientRect().top <= 30);
      const s = all[all.length - 1] ?? document.querySelector<HTMLElement>("[data-bar]");
      if (!s) return;
      const [bg, ink] = s.dataset.bar!.split(" ");
      ref.current!.style.backgroundColor = bg; ref.current!.style.color = ink;
      ref.current!.style.setProperty("--b", ink); ref.current!.style.setProperty("--c", bg);
      setHere(s.dataset.group ?? s.id);
    };
    const ask = () => { frame ||= requestAnimationFrame(look); };
    look();
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); addEventListener("bar", ask);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", ask); removeEventListener("resize", ask); removeEventListener("bar", ask); };
  }, []);
  return (
    <header ref={ref} className="fixed inset-x-0 top-0 z-30 flex h-[60px] items-center justify-between gap-5 px-[4vw] transition-colors duration-500">
      <a href="#top" aria-label={site.name} className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap max-[384px]:hidden text-[22px] font-extrabold tracking-[-.03em] no-underline [font-stretch:80%]"><Logo className="h-[30px] w-[30px] shrink-0" /><span className="max-sm:hidden">{site.name}</span></a>
      <nav aria-label="Main" className="flex flex-1 items-center justify-between gap-3 text-[16px] font-semibold sm:flex-none sm:gap-8 sm:text-[17px]">
        {links.map(([label, id]) => <a key={id} href={`#${id}`} aria-current={here === id ? "true" : undefined} className={`inline-flex min-h-[44px] items-center decoration-2 underline-offset-[6px] hover:underline ${here === id ? "underline" : "no-underline"}`}>{label}</a>)}
        <a href="#brief" aria-label="Start a project" className="act !min-h-[44px] !px-4 !text-[16px]"><span>Start<span className="max-sm:hidden"> a project</span></span></a>
      </nav>
    </header>
  );
}
