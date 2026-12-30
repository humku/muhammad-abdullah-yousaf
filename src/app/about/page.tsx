import About from "@/components/show/About";
import { founder, site, studio } from "@/components/site/studio";
import { about, Frame, trail } from "../frame";

export const metadata = about("/about", "About Abdullah, graphic designer and AI artist", "Meet the designer behind Abdullah Graphics. Product designs, Amazon listing images, characters and books, made remotely from Lahore, Pakistan.");
export default function Page() {
  return <Frame paper="about" data={[{ "@type": "AboutPage", "@id": `${site.url}/about#page`, name: "About Abdullah", url: `${site.url}/about`, mainEntity: { "@id": founder["@id"] } }, founder, studio, trail(["About", "/about"])]}><About /></Frame>;
}
