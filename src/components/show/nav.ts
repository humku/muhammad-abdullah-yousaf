import { fans, products, works, type Work } from "../themes/work";

export const slug = (name: string) => name.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-");
export const pageOf = (w: Work) => `/products/${slug(w.name!)}`;
export const all = [...products, ...fans];
export const menu: [label: string, href: string][] = [["Products", "/products"], ["Listing images", "/listing-images"], ["Characters", "/characters"], ["Books", "/books"], ["More work", "/more"]];

const jobs: Record<string, string[]> = {
  "Consistent characters and consulting": ["girl", "cat", "cast", "kids", "liquid", "dark"],
  "Book art": ["published", "jackson", "stories", "coloring", "people"],
  "Book formatting": ["formatting"],
};
/** The form, with the right kind of work already chosen. */
export const startFor = (w: Work) => {
  const job = w.name ? (products.includes(w) ? w.name : "Other product") : Object.keys(jobs).find((j) => jobs[j].includes(w.id)) ?? "Something else";
  return `/start?for=${slug(job)}`;
};

/** Everything used to be one long page. Links to its parts, such as /#growth or /#girl, now lead to the page that has them. */
const homes: Record<string, string[]> = {
  "/products": ["range", "fan-range", "sizes", "rug-sizes"],
  "/listing-images": ["sets", "listing", "4k"],
  "/characters": ["girl", "people-range", "cards", "kids", "cat", "cast", "dark"],
  "/books": ["books", "liquid", "sketch", "chakras", "published", "jackson", "stories", "coloring", "formatting"],
  "/more": ["motion", "thumbnails", "jackets", "rabia", "people", "pizza", "more"],
  "/start": ["brief", "questions"],
};
export const oldPlace = (hash: string) => {
  const full = hash.replace(/^#/, ""), id = full.replace(/^see-/, "");
  if (id === "monkey" || id === "consult") return "/characters#girl";
  const w = works.find((x) => x.id === id);
  if (w?.name) return all.includes(w) ? pageOf(w) : null;
  const page = Object.keys(homes).find((p) => homes[p].includes(id));
  return page ? (["range", "brief", "books"].includes(full) ? page : `${page}#${full}`) : null;
};
