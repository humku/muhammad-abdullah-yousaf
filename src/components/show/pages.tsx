"use client";
import { Hello } from "../cat/Kitty";
import { Questions } from "../site/Chrome";
import { faqs } from "../site/studio";
import { fans, products, works } from "../themes/work";
import Before from "./Before";
import Books from "./Books";
import Brief from "./Brief";
import Cards from "./Cards";
import Close from "./Close";
import FourK from "./FourK";
import Girl from "./Girl";
import Listing from "./Listing";
import Mascot from "./Mascot";
import Moving from "./Moving";
import Sets from "./Sets";
import Shell from "./Shell";
import Sizes from "./Sizes";
import Sketch from "./Sketch";
import Thumbs from "./Thumbs";
import Tile from "./Tile";
import Wall from "./Wall";

const pick = (...ids: string[]) => ids.map((id) => works.find((w) => w.id === id)!);
const people = pick("kids", "cat", "jackson", "cast");
const pagesOfBooks = pick("stories", "coloring", "formatting", "jackson");
const jobs = pick("people", "pizza");
const head = "mb-[6vh] flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10";
const pad = "px-[4vw] pb-[10vh] pt-[calc(60px+7vh)]";

export const Products = () => (
  <Shell>{() => <>
    <section id="range" data-bar="#ffffff #101114" className={`bg-white text-[#101114] ${pad}`}>
      <div className={head}>
        <div className="grid gap-3"><Hello say="Pick a product, hooman." /><h1 className="big xl">{products.length} products, <br />{products.reduce((n, w) => n + w.shots.length, 0)} designs</h1></div>
        <p className="lead md:max-w-[17em]">Thirty-two designs in each, and a full listing set for one of them. Open any product to see them all.</p>
      </div>
      <Wall works={products} at={[[0, 2], [768, 3], [1280, 4]]}>{(w) => <Tile work={w} />}</Wall>
    </section>
    {fans.length > 0 && <section id="fan-range" data-bar="#cbb7ff #24124f" className={`bg-[#cbb7ff] text-[#24124f] ${pad}`}>
      <div className={head}><h2 className="big lg">Fan favorites</h2><p className="lead md:max-w-[20em]">Anime, superheroes, cartoons and games. Twelve designs on every product.</p></div>
      <div className="grid grid-cols-2 items-end gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5">{fans.map((w) => <Tile key={w.id} work={w} />)}</div>
    </section>}
    <Sizes />
    <Close stickers={["48", "51"]} next={["See listing images", "/listing-images"]} />
  </>}</Shell>
);

export const Listings = () => (
  <Shell>{(open) => <>
    <section data-bar="#fff3bf #3d2a00" className="grid gap-5 bg-[#fff3bf] px-[4vw] pb-[6vh] pt-[calc(60px+7vh)] text-[#3d2a00]">
      <Hello say="One artwork, ten pictures." /><h1 className="big xl">Listing images</h1>
      <p className="lead">Every picture an Amazon listing needs, made from one artwork: the main picture, sizes, uses, close-ups and real rooms.</p>
    </section>
    <Listing />
    <Sets open={open} />
    <FourK />
    <Close stickers={["46", "12"]} next={["See characters", "/characters"]} />
  </>}</Shell>
);

export const Characters = () => (
  <Shell>{(open) => <>
    <Girl open={open} />
    <section id="people-range" data-bar="#bdf0d6 #0c4434" className={`bg-[#bdf0d6] text-[#0c4434] ${pad}`}>
      <h2 className="big lg mb-[6vh]">Heroes for books, <br />brands and games</h2>
      <div className="grid items-end gap-x-3 gap-y-9 sm:grid-cols-2 md:gap-x-5 lg:grid-cols-6">{people.map((w, i) => <Tile key={w.id} work={w} open={open} note={w.line} className={["lg:col-span-4", "lg:col-span-2", "lg:col-span-4", "lg:col-span-2"][i]} />)}</div>
    </section>
    <Mascot open={open} />
    <Sketch />
    <Cards open={open} />
    <Close stickers={["09", "53"]} title="Bring your character to life" to="/start?for=consistent-characters-and-consulting" next={["See books", "/books"]} />
  </>}</Shell>
);

export const BookPage = () => (
  <Shell>{(open) => <>
    <Books open={open} />
    <section id="book-work" data-bar="#ffffff #101114" className={`bg-white text-[#101114] ${pad}`}>
      <div className={head}><h2 className="big lg">Inside the book</h2><p className="lead md:max-w-[20em]">Story scenes, coloring pages, one hero from first page to last, and the layout that holds it all.</p></div>
      <Wall works={pagesOfBooks} at={[[0, 1], [640, 2]]} note={0.16}>{(w) => <Tile work={w} open={open} note={w.line} />}</Wall>
    </section>
    <Close stickers={["54", "43"]} title="Start your book" to="/start?for=book-art" next={["See characters", "/characters"]} />
  </>}</Shell>
);

export const More = () => (
  <Shell>{(open) => <>
    <section data-bar="#fff3bf #3d2a00" className="grid gap-5 bg-[#fff3bf] px-[4vw] pb-[6vh] pt-[calc(60px+7vh)] text-[#101114]">
      <Hello say="I do other tricks too." /><h1 className="big xl">More work</h1>
      <nav aria-label="On this page" className="flex flex-wrap gap-x-7">{[["Moving pictures", "motion"], ["YouTube thumbnails", "thumbnails"], ["Before and after", "jackets"], ["Client work", "client-work"]].map(([label, id]) => <a key={id} href={`#${id}`} className="text">{label}</a>)}</nav>
    </section>
    <Moving />
    <Thumbs open={open} />
    <Before open={open} />
    <section id="client-work" data-bar="#fff3bf #3d2a00" className={`bg-[#fff3bf] text-[#101114] ${pad}`}>
      <h2 className="big lg mb-[6vh]">Client work</h2>
      <Wall works={jobs} at={[[0, 1], [640, 2]]} note={0.16}>{(w) => <Tile work={w} open={open} note={w.line} />}</Wall>
    </section>
    <Close stickers={["50", "49"]} next={["See products", "/products"]} />
  </>}</Shell>
);

export const Start = () => (
  <Shell>{() => <>
    <Brief />
    <section id="questions" data-bar="#ffffff #101114" className="grid gap-10 bg-white px-[4vw] py-[12vh] text-[#101114] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-[6vw]">
      <h2 className="big lg">Before you ask</h2>
      <div className="ask-list"><Questions items={faqs} /></div>
    </section>
  </>}</Shell>
);
