import { BookPage } from "@/components/show/pages";
import { about, Frame, trail } from "../frame";

export const metadata = about("/books", "Book covers, illustration and formatting", "Covers, mascots, story scenes, coloring pages and page layout, set up ready for print and ebook.");
export default function Page() { return <Frame paper="books" data={[trail(["Books", "/books"])]}><BookPage /></Frame>; }
