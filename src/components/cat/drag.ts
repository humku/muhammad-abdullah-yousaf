import type { PointerEvent } from "react";

let top = 5;
/** Lets a sticker or a window be picked up and dropped somewhere else in its section. */
export const drag = (e: PointerEvent<HTMLElement>, el: HTMLElement) => {
  if (e.button) return;
  e.preventDefault();
  const grip = e.currentTarget, dx = e.clientX - el.offsetLeft, dy = e.clientY - el.offsetTop, box = el.offsetParent!;
  grip.setPointerCapture(e.pointerId); el.style.zIndex = String(++top % 30 || 1);
  const move = (v: globalThis.PointerEvent) => {
    el.style.left = `${Math.min(box.clientWidth - 40, Math.max(40 - el.offsetWidth, v.clientX - dx))}px`;
    el.style.top = `${Math.min(box.clientHeight - 40, Math.max(0, v.clientY - dy))}px`;
  };
  const end = () => { grip.removeEventListener("pointermove", move); grip.removeEventListener("pointerup", end); grip.removeEventListener("pointercancel", end); };
  grip.addEventListener("pointermove", move); grip.addEventListener("pointerup", end); grip.addEventListener("pointercancel", end);
};
