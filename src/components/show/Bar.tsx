"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "../site/Logo";
import { site } from "../site/studio";
import { menu } from "./nav";

/** Takes the colours of the section behind it. Sections say theirs in data-bar as "background ink". */
export default function Bar() {
  const ref = useRef<HTMLElement>(null), toggle = useRef<HTMLButtonElement>(null), path = usePathname();
  const [list, setList] = useState(false);
  useEffect(() => {
    let frame = 0;
    const look = () => {
      frame = 0;
      const bar = ref.current;
      if (!bar) return; // the visitor has just gone to another page
      // The catalogue pages keep one colour from top to bottom.
      const page = document.querySelector<HTMLElement>("[data-page]");
      const all = Array.from(document.querySelectorAll<HTMLElement>("[data-bar]")).filter((s) => s.getBoundingClientRect().top <= 30);
      const s = page ?? all[all.length - 1] ?? document.querySelector<HTMLElement>("[data-bar]");
      if (!s) return;
      const [bg, ink] = (s.dataset.page ?? s.dataset.bar)!.split(" ");
      bar.style.backgroundColor = bg; bar.style.color = ink;
      bar.style.setProperty("--b", ink); bar.style.setProperty("--c", bg);
    };
    const ask = () => { frame ||= requestAnimationFrame(look); };
    look();
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); addEventListener("bar", ask);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", ask); removeEventListener("resize", ask); removeEventListener("bar", ask); };
  }, []);
  useEffect(() => setList(false), [path]);
  useEffect(() => {
    if (!list) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setList(false); toggle.current?.focus(); } };
    const wide = matchMedia("(min-width: 1080px)"), shut = () => setList(false);
    document.documentElement.style.overflow = "hidden";
    addEventListener("keydown", key); wide.addEventListener("change", shut);
    return () => { document.documentElement.style.overflow = ""; removeEventListener("keydown", key); wide.removeEventListener("change", shut); };
  }, [list]);
  const on = (href: string) => (path === href ? "page" : path.startsWith(`${href}/`) ? "true" : undefined);
  return (
    <header ref={ref} className="fixed inset-x-0 top-0 z-30 flex h-[60px] items-center justify-between gap-4 px-[4vw] transition-colors duration-500">
      <Link href="/" aria-label={`${site.name}, home`} className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap text-[22px] font-extrabold tracking-[-.03em] no-underline [font-stretch:80%]"><Logo className="h-[30px] w-[30px] shrink-0" /><span className="max-[430px]:hidden">{site.name}</span></Link>
      <nav aria-label="Main" className="flex items-center gap-3 text-[17px] font-semibold min-[1080px]:gap-7">
        {menu.map(([label, href]) => <Link key={href} href={href} aria-current={on(href)} className={`inline-flex min-h-[44px] items-center whitespace-nowrap decoration-2 underline-offset-[6px] hover:underline max-[1079px]:hidden ${on(href) ? "underline" : "no-underline"}`}>{label}</Link>)}
        <Link href="/start" aria-current={on("/start")} className="act !min-h-[44px] !px-4 !text-[16px]"><span>Start a project</span></Link>
        <button ref={toggle} type="button" aria-expanded={list} aria-controls="menu" onClick={() => setList(!list)} className="min-h-[44px] w-[52px] cursor-pointer border-0 bg-transparent p-0 text-right text-[17px] font-bold text-current min-[1080px]:hidden">{list ? "Close" : "Menu"}</button>
      </nav>
      {list && <nav id="menu" aria-label="Pages" className="drop fixed inset-x-0 bottom-0 top-[60px] grid content-center gap-[1.5vh] overflow-y-auto px-[4vw] pb-[8vh] min-[1080px]:hidden" style={{ background: "var(--c)" }}>
        {menu.map(([label, href]) => <Link key={href} href={href} aria-current={on(href)} onClick={() => setList(false)} className={`big py-[.12em] text-[clamp(44px,13vw,84px)] decoration-[4px] underline-offset-[8px] ${on(href) ? "underline" : "no-underline"}`}>{label}</Link>)}
      </nav>}
    </header>
  );
}
