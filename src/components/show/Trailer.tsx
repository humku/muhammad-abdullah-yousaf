"use client";
import { useState } from "react";
import { src } from "../themes/work";

/** The book trailer. The film is only fetched when someone asks for it. */
export default function Trailer() {
  const [on, setOn] = useState(false);
  return (
    <section id="trailer" className="grid gap-[4vh] bg-[#046b80] text-white">
      <h2 className="big lg">Watch the trailer</h2>
      <div className="relative mx-auto aspect-video w-full max-w-[calc(60svh*16/9)] overflow-hidden rounded-[26px] bg-black">
        {on
          ? <video ref={(v) => v?.focus({ preventScroll: true })} className="block h-full w-full" src="/t/motion/liquid-trailer.mp4" poster={src("la-film")} aria-label="Book trailer for The Liquid Accordion" controls autoPlay playsInline />
          : <button type="button" onClick={() => setOn(true)} aria-label="Play the trailer for The Liquid Accordion" className="group block h-full w-full cursor-pointer border-0 bg-transparent p-0">
              <img src={src("la-film")} alt="Scene from the book trailer for The Liquid Accordion" loading="lazy" className="block h-full w-full object-cover" />
              <span aria-hidden="true" className="absolute bottom-[5%] left-1/2 grid h-[clamp(48px,6vw,92px)] w-[clamp(48px,6vw,92px)] -translate-x-1/2 place-items-center rounded-full bg-[#ffc845] text-[#0b2b45] transition-transform duration-300 group-hover:scale-110"><svg viewBox="0 0 24 24" className="h-1/2 w-1/2" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z" /></svg></span>
            </button>}
      </div>
    </section>
  );
}
