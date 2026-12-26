import {
  CIEN,
  JASNY,
  Karta,
  LINIA,
  NIEBIESKI,
  PoleIlustracji,
  SREDNI,
  SZARY,
} from "@/domeny/seo/StylIlustracji";

// Rysunki usług w stylu poradnika SEO: białe karty z cieniem, jasne koła, niebieskie obiekty z gradientem. Pole 400 x 240, bez tekstu.
type Usluga = "strona" | "rolki" | "seo" | "chatbot";

function Rysunek({ usluga }: { usluga: Usluga }) {
  const a = `url(#u-${usluga}-a)`;
  const c = `url(#u-${usluga}-c)`;
  const tlo = (
    <>
      <circle cx="344" cy="46" r="66" fill={JASNY} />
      <circle cx="56" cy="204" r="54" fill={JASNY} />
    </>
  );
  switch (usluga) {
    case "strona":
      return (
        <>
          {tlo}
          <Karta x={56} y={34} w={288} h={172} r={12} />
          <path
            d="M56 70V46a12 12 0 0 1 12-12h264a12 12 0 0 1 12 12v24z"
            fill={NIEBIESKI}
          />
          <circle cx="76" cy="52" r="5" fill="#fff" opacity="0.8" />
          <circle cx="94" cy="52" r="5" fill="#fff" opacity="0.6" />
          <circle cx="112" cy="52" r="5" fill="#fff" opacity="0.4" />
          <rect x="76" y="90" width="120" height="14" rx="7" fill={a} />
          <rect x="76" y="116" width="150" height="7" rx="3.5" fill={SREDNI} />
          <rect x="76" y="132" width="130" height="7" rx="3.5" fill={SZARY} />
          <rect x="76" y="156" width="74" height="24" rx="12" fill="#dc143c" />
          <rect
            x="236"
            y="90"
            width="90"
            height="90"
            rx="10"
            fill={a}
            style={CIEN}
          />
          <circle cx="281" cy="122" r="14" fill="#fff" opacity="0.85" />
          <path
            d="M246 172c14-24 28-24 36-8 8-14 18-14 34 8z"
            fill="#fff"
            opacity="0.6"
          />
        </>
      );
    case "rolki":
      return (
        <>
          {tlo}
          <Karta x={142} y={14} w={116} h={212} r={20} />
          <rect x="156" y="34" width="88" height="150" rx="10" fill={a} />
          <circle cx="200" cy="108" r="24" fill="#fff" opacity="0.92" />
          <path d="M193 96l20 12-20 12z" fill="#dc143c" />
          <rect x="156" y="194" width="60" height="7" rx="3.5" fill={SREDNI} />
          <circle cx="238" cy="198" r="8" fill="#dc143c" />
          <Karta x={46} y={70} w={66} h={52} r={10} />
          <path
            d="M79 108c-12-8-14-18-8-21 4-2 7 0 8 4 1-4 4-6 8-4 6 3 4 13-8 21z"
            fill="#dc143c"
          />
          <Karta x={290} y={120} w={66} h={52} r={10} />
          <rect x="302" y="136" width="42" height="7" rx="3.5" fill={SREDNI} />
          <rect x="302" y="150" width="30" height="7" rx="3.5" fill={SZARY} />
        </>
      );
    case "seo":
      return (
        <>
          {tlo}
          <Karta x={48} y={40} w={304} h={44} r={22} />
          <rect x="72" y="58" width="150" height="8" rx="4" fill={SZARY} />
          <circle
            cx="322"
            cy="62"
            r="10"
            fill="none"
            stroke={NIEBIESKI}
            strokeWidth="3"
          />
          <path
            d="M329 69l7 7"
            stroke={NIEBIESKI}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <Karta x={72} y={104} w={256} h={100} r={12} />
          <rect x="94" y="122" width="90" height="8" rx="4" fill={a} />
          <rect x="94" y="138" width="200" height="6" rx="3" fill={SREDNI} />
          <rect x="94" y="152" width="170" height="6" rx="3" fill={SZARY} />
          <rect x="94" y="172" width="70" height="8" rx="4" fill={SZARY} />
          <circle cx="332" cy="104" r="22" fill="#dc143c" style={CIEN} />
          <text
            x="332"
            y="112"
            textAnchor="middle"
            fontSize="22"
            fontWeight="700"
            fill="#fff"
          >
            1
          </text>
        </>
      );
    default:
      return (
        <>
          {tlo}
          <g style={CIEN}>
            <rect
              x="46"
              y="44"
              width="190"
              height="64"
              rx="16"
              fill="#fff"
              stroke={LINIA}
            />
            <path d="M70 108l-6 20 26-20z" fill="#fff" stroke={LINIA} />
            <rect x="46" y="44" width="190" height="64" rx="16" fill="#fff" />
          </g>
          <rect x="64" y="64" width="120" height="8" rx="4" fill={SREDNI} />
          <rect x="64" y="82" width="90" height="8" rx="4" fill={SZARY} />
          <g style={CIEN}>
            <rect x="160" y="132" width="194" height="64" rx="16" fill={a} />
            <path d="M330 196l6 20-26-20z" fill="#0062e6" />
          </g>
          <rect
            x="180"
            y="152"
            width="120"
            height="8"
            rx="4"
            fill="#fff"
            opacity="0.9"
          />
          <rect
            x="180"
            y="168"
            width="150"
            height="8"
            rx="4"
            fill="#fff"
            opacity="0.6"
          />
          <circle cx="324" cy="62" r="14" fill={c} />
        </>
      );
  }
}

export function IlustracjaUslugi({
  usluga,
  className = "",
}: {
  usluga: Usluga;
  className?: string;
}) {
  return (
    <PoleIlustracji className={className} tlo="biale">
      <defs>
        <linearGradient id={`u-${usluga}-a`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6bb0ff" />
          <stop offset="1" stopColor="#0062e6" />
        </linearGradient>
        <linearGradient id={`u-${usluga}-c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe08a" />
          <stop offset="1" stopColor="#ffa530" />
        </linearGradient>
      </defs>
      <Rysunek usluga={usluga} />
    </PoleIlustracji>
  );
}
