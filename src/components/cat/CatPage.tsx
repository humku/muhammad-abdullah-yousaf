"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Cat from "../show/Cat";
import { oldPlace } from "../show/nav";
import Shell from "../show/Shell";

/** The five ways on from here, each in the colour of the page it opens. */
const doors: [name: string, href: string, colour: string][] = [["Products", "/products", "#bdf0d6"], ["Listing images", "/listing-images", "#cbb7ff"], ["Characters", "/characters", "#fff3bf"], ["Books", "/books", "#ffd9a8"], ["More work", "/more", "#a9d8ff"]];

/** The wheel keeps turning for a moment after the page changes. Without this the visitor would land halfway down the next page. */
function settle() {
  const start = Date.now(); let last = start, there = 0;
  const stop = (e: Event) => { e.preventDefault(); last = Date.now(); };
  addEventListener("wheel", stop, { passive: false });
  const t = window.setInterval(() => {
    const now = Date.now(); if (location.pathname !== "/") there ||= now;
    if (now - start > 5000 || (there && now - there > 300 && (now - last > 180 || now - there > 1200))) { clearInterval(t); removeEventListener("wheel", stop); }
  }, 50);
}

/** There is nothing further down this page, so scrolling on opens Products. */
function useOnward() {
  const router = useRouter();
  useEffect(() => {
    const born = Date.now(); let gone = false, sum = 0, last = 0, from = 0;
    const end = () => innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    // The first moment is left alone, so a wheel still turning after the Back button does not leave again.
    const go = () => { if (gone || Date.now() - born < 700 || !end() || document.documentElement.style.overflow === "hidden") return; gone = true; settle(); router.push("/products"); };
    const wheel = (e: WheelEvent) => { if (e.ctrlKey) return; const now = Date.now(); if (now - last > 400 || e.deltaY < 0 || !end()) sum = 0; last = now; if (end()) sum += Math.max(0, e.deltaY); if (sum > 90) go(); };
    const down = (e: TouchEvent) => { from = end() ? e.touches[0].clientY : 0; };
    const move = (e: TouchEvent) => { if (from && e.touches.length === 1 && from - e.touches[0].clientY > 70) go(); };
    const key = (e: KeyboardEvent) => { if (["ArrowDown", "PageDown"].includes(e.key) && !e.repeat) go(); };
    addEventListener("wheel", wheel, { passive: true }); addEventListener("touchstart", down, { passive: true }); addEventListener("touchmove", move, { passive: true }); addEventListener("keydown", key);
    return () => { removeEventListener("wheel", wheel); removeEventListener("touchstart", down); removeEventListener("touchmove", move); removeEventListener("keydown", key); };
  }, [router]);
}

function Landing() {
  useOnward();
  return (
    <section data-bar="#ffb8d9 #3a0d3f" className="land">
      <div className="land-text">
        <h1 className="fat out">Pawfect designs <br />for brands that sell</h1>
        <p className="say">Hi, I&apos;m Abdullah, a designer who works with AI images. What would you like to see?</p>
        <nav aria-label="Pages" className="ways">{doors.map(([name, href, colour]) => <Link key={href} href={href} style={{ background: colour }}>{name}</Link>)}</nav>
      </div>
      <div className="land-side"><img src="/cat/leg.webp" alt="" width={600} height={1500} className="wave" /><img src="/cat/body.webp" alt="" width={1200} height={750} className="chest" /><Cat big fur="/cat/face.webp" colour={null} /></div>
    </section>
  );
}

export default function CatPage() {
  // Links made while everything was one page, such as /#growth or /#girl, still lead to the right place.
  useEffect(() => {
    const go = () => { const id = location.hash.slice(1), to = id && !document.getElementById(id) && oldPlace(id); if (to) location.replace(to); };
    go(); addEventListener("hashchange", go); return () => removeEventListener("hashchange", go);
  }, []);
  return <Shell>{() => <Landing />}</Shell>;
}
