// Inline SVG instead of emoji: Windows doesn't ship flag emoji and renders "BR"/"US" letters.
const STRIPE = 20 / 13;

function BrazilFlag() {
  return (
    <>
      <rect width="28" height="20" fill="#009C3B" />
      <path d="M14 2.4 25.2 10 14 17.6 2.8 10Z" fill="#FFDF00" />
      <circle cx="14" cy="10" r="4.4" fill="#002776" />
      <path d="M9.9 8.9c3-.5 6 .3 8.2 2.4" fill="none" stroke="#fff" strokeWidth="0.9" />
    </>
  );
}

function UsaFlag() {
  return (
    <>
      <rect width="28" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={i * STRIPE} width="28" height={STRIPE} fill="#B22234" />
      ))}
      <rect width="12.5" height={STRIPE * 7} fill="#3C3B6E" />
      {[2.2, 5.4, 8.6].flatMap((y) =>
        [2.2, 4.9, 7.6, 10.3].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.75" fill="#fff" />)
      )}
    </>
  );
}

export default function FlagIcon({ lang, className = "" }: { lang: "pt" | "en"; className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      aria-hidden="true"
      className={`shrink-0 overflow-hidden rounded-[2px] ${className}`}
    >
      {lang === "pt" ? <BrazilFlag /> : <UsaFlag />}
    </svg>
  );
}
