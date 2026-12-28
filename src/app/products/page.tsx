import { Products } from "@/components/show/pages";
import { about, Frame, trail } from "../frame";

export const metadata = about("/products", "Product designs for 24 product types", "Tapestries, rugs, controllers, signs, flags, magnets and more. 24 product types with 32 designs in each, and a full listing set for every one.");
export default function Page() { return <Frame paper="products" data={[trail(["Products", "/products"])]}><Products /></Frame>; }
