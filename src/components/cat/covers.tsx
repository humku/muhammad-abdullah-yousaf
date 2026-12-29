import { fans, products } from "../themes/work";
import Cover, { type Line } from "./Cover";

const designs = products.reduce((n, w) => n + w.shots.length, 0);
const menu: Line[] = [["All products", "#range", products.length], ...(fans.length ? [["Fan favorites", "#fan-range", fans.length] as Line] : []), ["Signs, both ways up", "#sizes", 10], ["Rugs in three sizes", "#rug-sizes", 6]];

/** The top of the Products page. The landing page ends on the same thing, so scrolling on from there arrives without a jump. */
export const ProductsCover = ({ from = "" }: { from?: string }) => (
  <Cover say="Pick a product, hooman." as={from ? "h2" : "h1"} title={<>{products.length} products, <br />{designs} designs</>} line="Thirty-two designs in each, and a full listing set for one of them. Open any product to see them all."
    menu={menu.map(([label, href, n]) => [label, from + href, n])} />
);
