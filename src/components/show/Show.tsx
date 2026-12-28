"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { services as pages } from "../site/studio";
import { fans, products, services, works } from "../themes/work";
import Bar from "./Bar";
import Before from "./Before";
import Books from "./Books";
import Brief from "./Brief";
import Cards from "./Cards";
import FourK from "./FourK";
import Girl from "./Girl";
import Hero from "./Hero";
import Listing from "./Listing";
import Mascot from "./Mascot";
import Moving from "./Moving";
import Sets from "./Sets";
import Sizes from "./Sizes";
import Sketch from "./Sketch";
import Thumbs from "./Thumbs";
import Tile from "./Tile";
import Wall from "./Wall";
import Viewer from "./Viewer";

const pick = (...ids: string[]) => ids.map((id) => works.find((w) => w.id === id)!);
const people = pick("kids", "cat", "jackson", "cast");
const jobs = pick("people", "pizza", "stories", "coloring", "formatting");
/** Sections of the page. Any other address after the # opens that piece of work. */
const places = new Set(["girl", "jackets", "motion"]);
/** Work that joined another section keeps its old links. */
const moved = new Set(["monkey", "consult"]);

export default function Show() {
  const [shown, setShown] = useState<{ id: string; from?: DOMRect; view?: "set" } | null>(null);
  const pushed = useRef(false);
  const read = useCallback(() => {
    if (moved.has(location.hash.slice(1))) { history.replaceState(null, "", "#girl"); document.getElementById("girl")?.scrollIntoView({ behavior: "instant" }); }
    const id = location.hash.slice(1), work = works.find((w) => w.id === id);
    setShown((now) => (work && !places.has(id) && id !== "liquid" ? (now?.id === id ? now : { id }) : now && id === `see-${now.id}` ? now : works.some((w) => `see-${w.id}` === id) ? { id: id.slice(4) } : null));
  }, []);
  useEffect(() => { read(); addEventListener("popstate", read); addEventListener("hashchange", read); return () => { removeEventListener("popstate", read); removeEventListener("hashchange", read); }; }, [read]);
  const open = useCallback((id: string, el?: HTMLElement, view?: "set") => {
    setShown({ id, from: el?.getBoundingClientRect(), view });
    history.pushState(null, "", places.has(id) || id === "liquid" ? `#see-${id}` : `#${id}`); pushed.current = true;
  }, []);
  const close = useCallback(() => {
    setShown(null);
    if (pushed.current) { pushed.current = false; history.back(); } else history.replaceState(null, "", location.pathname);
  }, []);
  // Pictures up to five screens ahead start loading quietly once the first screen is done, so they are there on arrival.
  useEffect(() => {
    if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) return;
    const io = new IntersectionObserver((all) => all.forEach((e) => { if (!e.isIntersecting) return; const im = e.target as HTMLImageElement; io.unobserve(im); im.setAttribute("fetchpriority", "low"); im.loading = "eager"; }), { rootMargin: "0px 0px 500% 0px" });
    let wait = 0;
    const start = () => { wait = window.setTimeout(() => document.querySelectorAll<HTMLImageElement>('main img[loading="lazy"]').forEach((im) => io.observe(im)), 1200); };
    if (document.readyState === "complete") start(); else addEventListener("load", start, { once: true });
    return () => { clearTimeout(wait); removeEventListener("load", start); io.disconnect(); };
  }, []);
  const work = shown && works.find((w) => w.id === shown.id);
  return (
    <>
      <Bar />
      <main>
        <Hero />
        <Listing />
        <Sets open={open} />
        <Sizes />
        <Mascot open={open} />
        <Sketch />
        <section id="range" data-bar="#ffffff #101114" className="bg-white px-[4vw] pb-[10vh] pt-[calc(60px+7vh)] text-[#101114]">
          <div className="mb-[7vh] flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10">
            <h2 className="big xl">{products.length} products, <br />{products.reduce((n, w) => n + w.shots.length, 0)} designs</h2>
            <p className="lead md:max-w-[17em]">Thirty-two designs in each, and a full listing set for one of them. Open any product to see them all.</p>
          </div>
          <Wall works={products} at={[[0, 2], [768, 3], [1280, 4]]}>{(w) => <Tile work={w} open={open} />}</Wall>
        </section>
        {fans.length > 0 && <section id="fan-range" data-group="range" data-bar="#1d0f3d #ffe3f4" className="bg-[#1d0f3d] px-[4vw] pb-[9vh] pt-[calc(60px+6vh)] text-[#ffe3f4]">
          <div className="mb-[6vh] flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10"><h2 className="big lg">Fan favorites</h2><p className="lead md:max-w-[20em]">Anime, superheroes, cartoons and games. Twelve designs on every product.</p></div>
          <div className="grid grid-cols-2 items-end gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5">{fans.map((w) => <Tile key={w.id} work={w} open={open} />)}</div>
        </section>}
        <Girl open={open} />
        <section id="people-range" data-group="girl" data-bar="#ffd84d #1c2a6b" className="bg-[#ffd84d] px-[4vw] pb-[10vh] pt-[calc(60px+7vh)] text-[#1c2a6b]">
          <div className="mb-[6vh] flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10"><h2 className="big lg">Heroes for books, <br />brands and games</h2><a href="#brief" className="act self-start [--b:#1c2a6b] [--c:#ffd84d] md:self-end"><span>Create your character</span></a></div>
          <div className="grid items-end gap-x-3 gap-y-9 sm:grid-cols-2 md:gap-x-5 lg:grid-cols-6">{people.map((w, i) => <Tile key={w.id} work={w} open={open} note={w.line} className={["lg:col-span-4", "lg:col-span-2", "lg:col-span-4", "lg:col-span-2"][i]} />)}</div>
        </section>
        <Books open={open} />
        <Moving />
        <FourK />
        <Thumbs open={open} />
        <Before open={open} />
        <Cards open={open} />
        <section id="more" data-bar="#eef0f2 #101114" className="bg-[#eef0f2] px-[4vw] pb-[10vh] pt-[calc(60px+7vh)] text-[#101114]">
          <h2 className="big lg mb-[6vh]">More client work</h2>
          <Wall works={jobs} at={[[0, 1], [640, 2]]} note={0.16}>{(w) => <Tile work={w} open={open} note={w.line} />}</Wall>
        </section>
        <section id="services" data-bar="#101114 #ffffff" className="grid gap-[6vh] bg-[#101114] px-[4vw] pb-[10vh] pt-[calc(60px+7vh)] text-white">
          <h2 className="big lg">What are you launching next?</h2>
          <ul className="m-0 grid list-none p-0">{services.map(([h, p]) => { const page = pages.find((s) => s.name === h); return <li key={h} className="group grid gap-2 border-0 border-t border-solid border-white/25 py-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-center md:gap-10 md:py-7"><h3 className="big text-[clamp(32px,4.3vw,72px)] transition-[font-stretch] duration-500 [@media(hover:hover)]:group-hover:[font-stretch:100%]">{page ? <a href={`/services/${page.slug}`} className="no-underline">{h}</a> : h}</h3><div className="grid justify-items-start"><p className="lead text-neutral-200">{p}</p>{page && <a href={`/services/${page.slug}`} aria-label={`More about ${h}`} className="text">How it works</a>}</div></li>; })}</ul>
        </section>
        <Brief />
      </main>
      {work && <Viewer key={work.id} work={work} from={shown.from} first={shown.view} close={close} />}
    </>
  );
}
