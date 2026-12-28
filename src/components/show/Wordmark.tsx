"use client";
import { useCallback, useRef } from "react";
import { useProgress } from "./motion";

/** The studio's name stretches to fill the page as the page ends. */
export default function Wordmark({ name }: { name: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const draw = useCallback((p: number) => { ref.current!.style.fontStretch = `${62 + 63 * p}%`; }, []);
  useProgress(ref, "end", draw);
  return <p ref={ref} aria-hidden="true" className="m-0 select-none whitespace-nowrap font-extrabold leading-[.8] tracking-[-.03em] text-[10.7vw]">{name}</p>;
}
