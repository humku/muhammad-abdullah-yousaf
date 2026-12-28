import { Listings } from "@/components/show/pages";
import { about, Frame, trail } from "../frame";

export const metadata = about("/listing-images", "Amazon listing images", "Main picture, sizes, uses, close-ups and room scenes, all made from one artwork. See a full listing set for every product.");
export default function Page() { return <Frame paper="listings" data={[trail(["Listing images", "/listing-images"])]}><Listings /></Frame>; }
