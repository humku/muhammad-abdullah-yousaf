"use client";
import { useEffect, useRef, useState } from "react";
import Img from "../themes/Img";
import { web } from "../themes/work";
import { Hello } from "../cat/Kitty";
import { useWhileSeen } from "./motion";

const books = [
  { k: "pub-agreements", inside: "pub-agreements-in", name: "The Outlier Agreements", ratio: 1854 / 1400, link: "https://www.amazon.com/Outlier-Agreements-Andrew-McCombe/dp/1763592049", bg: "#d5dde3" },
  { k: "pub-swing", inside: "pub-swing-in", name: "The Perfect Swing", ratio: 1868 / 1400, link: "https://www.amazon.com/Perfect-Swing-Andrew-McCombe/dp/0646896997", bg: "#e8cdb2" },
  { k: "book-scroll", inside: "book-spread", name: "The Lost Scroll of Integrity", ratio: 1900 / 1425, bg: "#e5c79a" },
];
const ink = "#17191c";

/** Books that open, because the inside is half of the work. */
export default function Books({ open: view }: { open: (id: string) => void }) {
  const root = useRef<HTMLElement>(null), busy = useRef(0);
  const [on, setOn] = useState(0), [open, setOpen] = useState(false);
  const arrive = useRef(() => { const t = window.setTimeout(() => setOpen(true), 450); return () => clearTimeout(t); });
  useWhileSeen(root, arrive.current, "-35%");
  const pick = (i: number) => {
    if (i === on) return setOpen(!open);
    clearTimeout(busy.current); setOpen(false);
    busy.current = window.setTimeout(() => { setOn(i); busy.current = window.setTimeout(() => setOpen(true), 260); }, open ? 900 : 0);
  };
  const b = books[on];
  useEffect(() => { dispatchEvent(new Event("bar")); }, [on]);
  return (
    <section ref={root} id="books" data-bar={`${b.bg} ${ink}`} className="grid min-h-[100svh] content-center gap-[4vh] overflow-hidden px-[4vw] pb-[7vh] pt-[calc(60px+4vh)] transition-colors duration-700" style={{ background: b.bg, color: ink }}>
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between md:gap-10">
        <div className="grid gap-3"><Hello say="I only sat on two of them." /><h1 className="big lg">Cover to cover</h1></div>
        <p className="lead md:max-w-[25em]">Covers, chapter openers, page layout and running footers for author Andrew McCombe, set up ready for print.</p>
      </div>
      <button type="button" onClick={() => setOpen(!open)} aria-label={`${b.name}, ${open ? "close" : "open"} the book`} className="book mx-auto block w-[min(92vw,calc(56svh*var(--r)))] cursor-pointer border-0 bg-transparent p-0" data-open={open} style={{ ["--r" as string]: b.ratio }}>
        <span className="body relative block" style={{ aspectRatio: String(b.ratio), transform: open ? undefined : "translateX(-25%)" }}>
          <span className="absolute inset-y-0 right-0 block w-1/2 overflow-hidden bg-white shadow-[0_30px_60px_-20px_rgb(0_0_0/.45)]"><Img src={web(b.inside)} alt={`Inside ${b.name}`} className="absolute right-0 top-0 h-full w-[200%] max-w-none" /></span>
          <span className="leaf absolute inset-y-0 left-1/2 block w-1/2">
            <span className="block overflow-hidden bg-black"><Img src={web(b.k)} alt={`Cover of ${b.name}`} className="h-full w-full max-w-none object-cover" /></span>
            <span className="block overflow-hidden bg-white"><Img src={web(b.inside)} alt="" className="absolute left-0 top-0 h-full w-[200%] max-w-none" /></span>
          </span>
        </span>
      </button>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 md:pr-[max(0px,calc(116px-4vw))]">
        <div role="group" aria-label="Choose a book" className="flex flex-wrap gap-x-7">{books.map((x, i) => <button key={x.k} type="button" aria-pressed={i === on} onClick={() => pick(i)} className={`min-h-[44px] cursor-pointer border-0 bg-transparent p-0 text-left text-[18px] font-bold text-current decoration-[3px] underline-offset-[7px] hover:underline md:text-[20px] ${i === on ? "underline" : ""}`}>{x.name}</button>)}</div>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-2">{b.link && <a href={b.link} target="_blank" rel="noopener" className="text">On sale on Amazon</a>}<button type="button" onClick={() => view("published")} className="act [--b:#17191c]" style={{ ["--c" as string]: b.bg }}><span>See every page</span></button></div>
      </div>
    </section>
  );
}
