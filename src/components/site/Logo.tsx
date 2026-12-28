/** A cat's face. It takes the colour of the text around it, and the eyes and nose show what is behind it. */
export default function Logo({ className = "" }: { className?: string }) {
  return <svg viewBox="2 1 44 46" aria-hidden="true" className={className} fill="currentColor"><path fillRule="evenodd" d="M4 3L17 12H31L44 3V30A15 15 0 0 1 29 45H19A15 15 0 0 1 4 30ZM15 22a3.500 4.500 0 1 0 0 9 3.500 4.500 0 0 0 0-9ZM33 22a3.500 4.500 0 1 0 0 9 3.500 4.500 0 0 0 0-9ZM21 33.500H27L24 37Z" /></svg>;
}
