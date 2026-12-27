"use client";
import { createContext, useContext, useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/** False for scenes far from the one on screen. Their pictures wait, so they never hold up the ones being looked at. */
export const Near = createContext(true);

export default function Img({ src, srcSet, ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const near = useContext(Near), ref = useRef<HTMLImageElement>(null);
  const [done, setDone] = useState(false);
  useEffect(() => { if (ref.current?.complete && ref.current.naturalWidth) setDone(true); }, []);
  const on = near || done;
  return <img ref={ref} loading="lazy" {...rest} srcSet={on ? srcSet : undefined} src={on ? src : undefined} onLoad={() => setDone(true)} />;
}
