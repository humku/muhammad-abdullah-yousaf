"use client";
import Link from "next/link";
import Cover from "../cat/Cover";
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
import Trailer from "./Trailer";
import Thumbs from "./Thumbs";
import Tile from "./Tile";
import Wall from "./Wall";

const pick = (...ids: string[]) => ids.map((id) => works.find((w) => w.id === id)!);
const people = pick("kids", "cat", "jackson", "cast");
const pagesOfBooks = pick("stories", "coloring", "formatting", "jackson");
const jobs = pick("people", "pizza");
const count = (id: string) => works.find((w) => w.id === id)!.shots.length;
const head = "mb-[6vh] flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-10";
const pad = "px-[4vw] pb-[10vh] pt-[calc(60px+7vh)]";

export const Products = () => (
  <Shell>{() => <>
    <Cover say="Pick a product, hooman." title={<>{products.length} products, <br />{products.reduce((n, w) => n + w.shots.length, 0)} designs</>} line="Thirty-two designs in each, and a full listing set for one of them. Open any product to see them all."
      menu={[["All products", "#range", products.length], ...(fans.length ? [["Fan favorites", "#fan-range", fans.length] as [string, string, number]] : []), ["Signs, both ways up", "#sizes", 10], ["Rugs in three sizes", "#rug-sizes", 6]]}>
      <Link href="/guides/resize-design-without-stretching" className="text justify-self-start">Guide: resize without stretching</Link>
    </Cover>
    <section id="range" className={pad}><h2 className="big md mb-[4vh]">All products</h2><Wall works={products} at={[[0, 2], [768, 3], [1280, 4]]}>{(w) => <Tile work={w} />}</Wall></section>
    {fans.length > 0 && <section id="fan-range" className={pad}>
      <div className={head}><h2 className="big md">Fan favorites</h2><p className="lead md:max-w-[20em]">Anime, superheroes, cartoons and games. Twelve designs on every product.</p></div>
      <div className="grid grid-cols-2 items-end gap-x-3 gap-y-8 md:grid-cols-3 md:gap-x-5">{fans.map((w) => <Tile key={w.id} work={w} />)}</div>
    </section>}
    <Sizes />
    <Close stickers={["48", "51"]} next={["See listing images", "/listing-images"]} />
  </>}</Shell>
);

export const Listings = () => (
  <Shell>{(open) => <>
    <Cover say="One artwork, ten pictures." title="Listing images" line="Every picture an Amazon listing needs, made from one artwork: the main picture, sizes, uses, close-ups and real rooms."
      menu={[["One artwork, ten images", "#listing", 10], ["A set for every product", "#sets", products.length + fans.length], ["4K for screen and print", "#4k", 4]]}>
      <Link href="/guides/amazon-listing-images" className="text justify-self-start">Guide: which images you need</Link>
    </Cover>
    <Listing />
    <Sets open={open} />
    <FourK />
    <Close stickers={["46", "12"]} next={["See characters", "/characters"]} />
  </>}</Shell>
);

export const Characters = () => (
  <Shell>{(open) => <>
    <Cover say="Yes, I pose too." title="Characters" line="One face, the same in every picture. For books, brands and games."
      menu={[["Consistent characters", "#girl", count("girl")], ["Heroes", "#people-range", people.length], ["Horror and fantasy", "#cards", count("dark")]]}>
      <Link href="/guides/consistent-ai-character" className="text justify-self-start">Guide: keep a character the same</Link>
    </Cover>
    <Girl open={open} />
    <section id="people-range" data-bar="#bdf0d6 #0c4434" className={`bg-[#bdf0d6] text-[#0c4434] ${pad}`}>
      <h2 className="big lg mb-[6vh]">Heroes for books, <br />brands and games</h2>
      <div className="grid items-end gap-x-3 gap-y-9 sm:grid-cols-2 md:gap-x-5 lg:grid-cols-6">{people.map((w, i) => <Tile key={w.id} work={w} open={open} note={w.line} className={["lg:col-span-4", "lg:col-span-2", "lg:col-span-4", "lg:col-span-2"][i]} />)}</div>
    </section>
    <Cards open={open} />
    <Close stickers={["09", "53"]} title="Bring your character to life" to="/start?for=consistent-characters-and-consulting" next={["See books", "/books"]} />
  </>}</Shell>
);

export const BookPage = () => (
  <Shell>{(open) => <>
    <Cover say="I only sat on two of them." title="Books" line="Covers, mascots, story scenes, coloring pages and page layout, set up ready for print."
      menu={[["Cover to cover", "#books", 3], ["The Liquid Accordion", "#liquid", 8], ["Book trailer", "#trailer", "0:58"], ["From sketch to finished", "#sketch", 3], ["The seven chakras", "#chakras", 8], ...pagesOfBooks.map((w) => [w.title, `#${w.id}`, w.shots.length] as [string, string, number])]} />
    <Books open={open} />
    <Mascot open={open} />
    <Trailer />
    <Sketch />
    <section id="book-work" data-bar="#ffffff #101114" className={`bg-white text-[#101114] ${pad}`}>
      <div className={head}><h2 className="big lg">Inside the book</h2><p className="lead md:max-w-[20em]">Story scenes, coloring pages, one hero from first page to last, and the layout that holds it all.</p></div>
      <Wall works={pagesOfBooks} at={[[0, 1], [640, 2]]} note={0.16}>{(w) => <Tile work={w} open={open} note={w.line} />}</Wall>
    </section>
    <Close stickers={["54", "43"]} title="Start your book" to="/start?for=book-art" next={["See characters", "/characters"]} />
  </>}</Shell>
);

export const More = () => (
  <Shell>{(open) => <>
    <Cover say="I do other tricks too." title="More work" line="Moving pictures, thumbnails, photo work and jobs for other clients."
      menu={[["Pictures that move", "#motion", count("motion")], ["YouTube thumbnails", "#thumbnails", count("thumbnails") - 2], ["Before and after", "#jackets", 3], ["Client work", "#client-work", jobs.length]]} />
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
    <div className="awning" aria-hidden="true" />
    <Brief />
    <section id="questions" data-bar="#ffffff #101114" className="grid gap-10 bg-white px-[4vw] py-[12vh] text-[#101114] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-[6vw]">
      <h2 className="big lg">Before you ask</h2>
      <div className="ask-list"><Questions items={faqs} /></div>
    </section>
  </>}</Shell>
);
