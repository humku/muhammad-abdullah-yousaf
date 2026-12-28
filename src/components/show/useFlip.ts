"use client";
import { useEffect, useRef, useState } from "react";
import { calm } from "./motion";

/** Flips through pictures like a flip-book: under the pointer, or in the middle of a phone screen. */
export function useFlip(files: string[], face: number, pace = 330) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(face), [live, setLive] = useState(false);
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
      i = (i + 1) % files.length;
      const im = new Image(); im.src = files[i];
      await im.decode().catch(() => {});
      if (stop) return;
      setOn(i); wait = window.setTimeout(next, pace);
    };
    wait = window.setTimeout(next, 90);
    return () => { stop = true; clearTimeout(wait); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live]);
  const mouse = () => matchMedia("(hover: hover)").matches;
  return { ref, on, live, hold: { onPointerEnter: () => mouse() && setLive(true), onPointerLeave: () => mouse() && setLive(false), onFocus: () => mouse() && setLive(true), onBlur: () => mouse() && setLive(false) } };
}
