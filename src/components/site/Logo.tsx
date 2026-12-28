/** A square with an A cut out of it. It takes the colour of the text around it. */
export default function Logo({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 48 48" aria-hidden="true" className={className} fill="currentColor"><path fillRule="evenodd" d="M0 0H48V48H0ZM17 0H31L45 48H32L29.500 39H18.500L16 48H3ZM24 14L27.500 29H20.500Z" /></svg>;
}
