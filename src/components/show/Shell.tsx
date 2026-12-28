"use client";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { works } from "../themes/work";
import Bar from "./Bar";
import { pageOf } from "./nav";
import Viewer from "./Viewer";

export type Open = (id: string, from?: HTMLElement, view?: "set") => void;
/** Sections that share their name with a piece of work. After the # they mean the section, and see-name opens the work. */
const places = new Set(["girl", "jackets", "motion", "liquid", "thumbnails"]);

/** The menu, the sections of one page, and the full-screen view of any piece of work on it. */
export default function Shell({ children }: { children: (open: Open) => ReactNode }) {
  const router = useRouter();
  const [shown, setShown] = useState<{ id: string; from?: DOMRect } | null>(null);
  const pushed = useRef(false);
  const read = useCallback(() => {
    // The Liquid Accordion moved from Characters to Books. Links sent out before that still arrive.
    if (location.pathname === "/characters" && /^#(liquid|sketch|chakras)$/.test(location.hash)) { router.replace(`/books${location.hash}`); return; }
    const hash = location.hash.slice(1), id = hash.replace(/^see-/, "");
    const work = works.find((w) => w.id === id && !w.name);
    setShown((now) => (work && !places.has(hash) ? (now?.id === id ? now : { id }) : null));
  }, [router]);
  useEffect(() => { read(); addEventListener("popstate", read); addEventListener("hashchange", read); return () => { removeEventListener("popstate", read); removeEventListener("hashchange", read); }; }, [read]);
  const open = useCallback<Open>((id, el, view) => {
    const w = works.find((x) => x.id === id)!;
    if (w.name) { router.push(pageOf(w) + (view ? "#listing-set" : "")); return; }
    setShown({ id, from: el?.getBoundingClientRect() });
    history.pushState(null, "", places.has(id) ? `#see-${id}` : `#${id}`); pushed.current = true;
  }, [router]);
  const close = useCallback(() => {
    setShown(null);
    if (pushed.current) { pushed.current = false; history.back(); } else history.replaceState(null, "", location.pathname);
  }, []);
  // Pictures up to three screens ahead start loading quietly once the first screen is done, so they are there on arrival.
  useEffect(() => {
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const io = new IntersectionObserver((all) => all.forEach((e) => { if (!e.isIntersecting) return; const im = e.target as HTMLImageElement; io.unobserve(im); im.setAttribute("fetchpriority", "low"); im.loading = "eager"; }), { rootMargin: "0px 0px 300% 0px" });
    let wait = 0;
    const start = () => { wait = window.setTimeout(() => document.querySelectorAll<HTMLImageElement>('main img[loading="lazy"]').forEach((im) => io.observe(im)), 1200); };
    if (document.readyState === "complete") start(); else addEventListener("load", start, { once: true });
    return () => { clearTimeout(wait); removeEventListener("load", start); io.disconnect(); };
  }, []);
  const work = shown && works.find((w) => w.id === shown.id);
  return (
    <>
      <Bar />
      <main>{children(open)}</main>
      {work && <Viewer key={work.id} work={work} from={shown.from} close={close} />}
    </>
  );
}
