import { punkty_gwiazdki, SZARY } from "@/domeny/seo/StylIlustracji";

// Rysunki miesięcy: białe karty z cieniem, koła w tle i kolorowe obiekty z gradientem. Każdy miesiąc ma własną paletę
// (tło, koła, akcent, gradienty), żeby kalendarz nie był jednolicie niebieski. Pole 400 x 240, bez tekstu.
// Identyfikatory gradientów mają numer miesiąca, bo ukryte karty (display: none) nie mogą dostarczać gradientów innym.
type Paleta = {
  tlo: string;
  jasny: string;
  akcent: string;
  glowny: [string, string];
  jasnyGradient: [string, string];
};

const PALETY: readonly Paleta[] = [
  // styczeń: indygo
  { tlo: "#dde3ff", jasny: "#bcc8ff", akcent: "#4f63e8", glowny: ["#8fa0ff", "#3b4bd1"], jasnyGradient: ["#e3e8ff", "#a9b6ff"] },
  // luty: róż
  { tlo: "#ffdde5", jasny: "#ffbccd", akcent: "#e6456e", glowny: ["#ff8fab", "#e0345f"], jasnyGradient: ["#ffe6ec", "#ffa9bd"] },
  // marzec: zieleń
  { tlo: "#daf3d8", jasny: "#b4e3b0", akcent: "#2fa84f", glowny: ["#7fdc8a", "#1f9d44"], jasnyGradient: ["#e5f8e3", "#a6e2a3"] },
  // kwiecień: morska zieleń
  { tlo: "#cdf0ee", jasny: "#a3e2de", akcent: "#0fa3a3", glowny: ["#6fd9d2", "#0a8f94"], jasnyGradient: ["#dcf6f4", "#8fdcd6"] },
  // maj: koral
  { tlo: "#ffe2d2", jasny: "#ffc5a6", akcent: "#ee6c2d", glowny: ["#ffa073", "#e2501a"], jasnyGradient: ["#ffeadf", "#ffb894"] },
  // czerwiec: słoneczna żółć
  { tlo: "#fff1bd", jasny: "#ffe282", akcent: "#f0a00b", glowny: ["#ffd35c", "#f28f00"], jasnyGradient: ["#fff5d0", "#ffd86b"] },
  // lipiec: błękit morza
  { tlo: "#cdeeff", jasny: "#9fdcff", akcent: "#0e9be0", glowny: ["#62cdfa", "#0877c4"], jasnyGradient: ["#dcf3ff", "#8fd3fb"] },
  // sierpień: limonka
  { tlo: "#eaf6c7", jasny: "#d0eb8f", akcent: "#6fa90b", glowny: ["#b5e04a", "#5b9400"], jasnyGradient: ["#f1f9d9", "#c6e57b"] },
  // wrzesień: bursztyn
  { tlo: "#fae4c6", jasny: "#f2c98f", akcent: "#d27a14", glowny: ["#f5b45e", "#c76a05"], jasnyGradient: ["#fcedd8", "#efbf7d"] },
  // październik: fiolet
  { tlo: "#e8dcfb", jasny: "#cfb8f5", akcent: "#7a43d9", glowny: ["#b48cf5", "#6430c8"], jasnyGradient: ["#efe6fd", "#c4a6f2"] },
  // listopad: grafit
  { tlo: "#d9dde6", jasny: "#b9c0cd", akcent: "#2b3446", glowny: ["#6b778f", "#1f2738"], jasnyGradient: ["#e3e6ed", "#aab3c4"] },
  // grudzień: zieleń choinki i czerwień
  { tlo: "#d8f0de", jasny: "#b0e2bb", akcent: "#d6313a", glowny: ["#4fc27a", "#1a8a47"], jasnyGradient: ["#e3f6e8", "#9fdcae"] },
];

const cien_palety = (pal: Paleta) => ({ filter: `drop-shadow(0 8px 14px ${pal.akcent}38)` }) as const;

function KartaP({ pal, x, y, w, h, r = 10 }: { pal: Paleta; x: number; y: number; w: number; h: number; r?: number }) {
  return (
    <g style={cien_palety(pal)}>
      <rect x={x} y={y} width={w} height={h} rx={r} fill="#fff" stroke={pal.jasny} />
    </g>
  );
}

function Gradienty({ numer, pal }: { numer: number; pal: Paleta }) {
  return (
    <defs>
      <linearGradient id={`m${numer}-a`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={pal.glowny[0]} />
        <stop offset="1" stopColor={pal.glowny[1]} />
      </linearGradient>
      <linearGradient id={`m${numer}-b`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={pal.jasnyGradient[0]} />
        <stop offset="1" stopColor={pal.jasnyGradient[1]} />
      </linearGradient>
      <linearGradient id={`m${numer}-c`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffe08a" />
        <stop offset="1" stopColor="#ffa530" />
      </linearGradient>
    </defs>
  );
}

function TloP({ pal, a = [344, 46], b = [56, 204] }: { pal: Paleta; a?: number[]; b?: number[] }) {
  return (
    <>
      <circle cx={a[0]} cy={a[1]} r="66" fill={pal.jasny} />
      <circle cx={b[0]} cy={b[1]} r="54" fill={pal.jasny} />
    </>
  );
}

function PaskiP({
  pal,
  x,
  y,
  szerokosci,
}: {
  pal: Paleta;
  x: number;
  y: number;
  szerokosci: number[];
}) {
  return (
    <>
      {szerokosci.map((szerokosc, numer) => (
        <rect
          key={numer}
          x={x}
          y={y + numer * 14}
          width={szerokosc}
          height="6"
          rx="3"
          fill={numer === 0 ? pal.jasny : SZARY}
        />
      ))}
    </>
  );
}

function Rysunek({ numer, pal }: { numer: number; pal: Paleta }) {
  const NIEBIESKI = pal.akcent;
  const SREDNI = pal.jasny;
  const LINIA = pal.jasny;
  const CIEN = cien_palety(pal);
  const Karta = (wlasciwosci: Omit<Parameters<typeof KartaP>[0], "pal">) => <KartaP pal={pal} {...wlasciwosci} />;
  const Tlo = (wlasciwosci: { a?: number[]; b?: number[] }) => <TloP pal={pal} {...wlasciwosci} />;
  const Paski = (wlasciwosci: { x: number; y: number; szerokosci: number[] }) => <PaskiP pal={pal} {...wlasciwosci} />;
  const a = `url(#m${numer}-a)`;
  const b = `url(#m${numer}-b)`;
  const c = `url(#m${numer}-c)`;

  switch (numer) {
    // Styczeń: kartka z kalendarza i płatek śniegu.
    case 0:
      return (
        <>
          <Tlo />
          <Karta x={120} y={26} w={160} h={186} r={14} />
          <path
            d="M120 70V40a14 14 0 0 1 14-14h132a14 14 0 0 1 14 14v30z"
            fill={NIEBIESKI}
          />
          <circle cx="160" cy="26" r="6" fill="#fff" stroke={LINIA} />
          <circle cx="240" cy="26" r="6" fill="#fff" stroke={LINIA} />
          <g stroke={a} strokeWidth="5" strokeLinecap="round" style={CIEN}>
            <path d="M200 104v70M169.7 121.5l60.6 35M169.7 156.5l60.6-35" />
          </g>
          <circle
            cx="200"
            cy="139"
            r="8"
            fill="#fff"
            stroke={NIEBIESKI}
            strokeWidth="3"
          />
          <Karta x={36} y={150} w={64} h={44} r={8} />
          <Paski x={48} y={164} szerokosci={[38, 30]} />
          <Karta x={304} y={60} w={64} h={44} r={8} />
          <Paski x={316} y={74} szerokosci={[38, 30]} />
        </>
      );
    // Luty: serce.
    case 1:
      return (
        <>
          <Tlo />
          <path
            d="M200 206C118 150 112 90 156 74c22-8 40 4 44 20 4-16 22-28 44-20 44 16 38 76-44 132z"
            fill={a}
            style={CIEN}
          />
          <ellipse
            cx="160"
            cy="98"
            rx="14"
            ry="8"
            transform="rotate(-35 160 98)"
            fill="#fff"
            opacity="0.4"
          />
          <Karta x={40} y={52} w={78} h={64} r={10} />
          <path
            d="M79 100c-16-10-18-22-10-26 5-2 9 1 10 5 1-4 5-7 10-5 8 4 6 16-10 26z"
            fill={NIEBIESKI}
          />
          <Karta x={290} y={128} w={74} h={56} r={10} />
          <Paski x={304} y={146} szerokosci={[44, 34]} />
          <path
            d="M330 52c-8-5-9-11-5-13 3-1 4 1 5 3 1-2 3-4 5-3 4 2 3 8-5 13z"
            fill={SREDNI}
          />
        </>
      );
    // Marzec: kwiat na kartce.
    case 2:
      return (
        <>
          <Tlo a={[60, 50]} b={[346, 204]} />
          <Karta x={104} y={20} w={192} h={202} r={14} />
          <path
            d="M200 124v84"
            stroke={pal.glowny[0]}
            strokeWidth="6"
            strokeLinecap="round"
          />
          <ellipse
            cx="226"
            cy="176"
            rx="24"
            ry="10"
            transform="rotate(-25 226 176)"
            fill={b}
          />
          <ellipse
            cx="174"
            cy="188"
            rx="22"
            ry="9"
            transform="rotate(25 174 188)"
            fill={b}
          />
          <g style={CIEN}>
            {[0, 72, 144, 216, 288].map((kat) => (
              <ellipse
                key={kat}
                cx="200"
                cy="72"
                rx="17"
                ry="30"
                transform={`rotate(${kat} 200 102)`}
                fill={a}
              />
            ))}
          </g>
          <circle cx="200" cy="102" r="16" fill={c} />
          <circle cx="195" cy="97" r="5" fill="#fff" opacity="0.55" />
        </>
      );
    // Kwiecień: kula ziemska i jajko.
    case 3:
      return (
        <>
          <Tlo />
          <circle cx="190" cy="118" r="76" fill={a} style={CIEN} />
          <path
            d="M150 84c12-12 36-14 42-2s-6 20-18 22-20 14-30 8-6-20 6-28zM206 128c14-6 34 0 38 14s-12 30-24 30-22-16-20-28z"
            fill="#fff"
            opacity="0.85"
          />
          <path
            d="M190 42c-24 26-24 106 0 152M190 42c24 26 24 106 0 152M114 118h152"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            opacity="0.35"
          />
          <Karta x={290} y={128} w={80} h={84} r={12} />
          <ellipse cx="330" cy="172" rx="22" ry="29" fill={c} />
          <path
            d="M310 168c8 5 12-5 20 0s12-5 20 0"
            fill="none"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <Karta x={34} y={150} w={70} h={48} r={8} />
          <Paski x={46} y={164} szerokosci={[44, 34]} />
        </>
      );
    // Maj: prezent (Dzień Matki) i flaga.
    case 4:
      return (
        <>
          <Tlo a={[340, 50]} b={[60, 204]} />
          <Karta x={34} y={46} w={84} h={76} r={10} />
          <path
            d="M52 62v50"
            stroke={SZARY}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect
            x="52"
            y="62"
            width="48"
            height="16"
            fill="#fff"
            stroke={LINIA}
          />
          <rect x="52" y="78" width="48" height="16" fill="#dc143c" />
          <g style={CIEN}>
            <rect x="140" y="112" width="124" height="92" rx="10" fill={a} />
            <rect
              x="130"
              y="90"
              width="144"
              height="30"
              rx="8"
              fill={NIEBIESKI}
            />
          </g>
          <rect
            x="194"
            y="90"
            width="16"
            height="114"
            fill="#fff"
            opacity="0.92"
          />
          <ellipse
            cx="180"
            cy="80"
            rx="22"
            ry="12"
            transform="rotate(-20 180 80)"
            fill="none"
            stroke="#fff"
            strokeWidth="6"
          />
          <ellipse
            cx="224"
            cy="80"
            rx="22"
            ry="12"
            transform="rotate(20 224 80)"
            fill="none"
            stroke="#fff"
            strokeWidth="6"
          />
          <circle cx="202" cy="86" r="7" fill="#fff" />
        </>
      );
    // Czerwiec: słońce i balon.
    case 5:
      return (
        <>
          <Tlo a={[60, 50]} b={[346, 204]} />
          <g stroke="#ffb64a" strokeWidth="5" strokeLinecap="round">
            {Array.from({ length: 12 }, (_, k) => {
              const kat = (Math.PI / 6) * k;
              return (
                <path
                  key={k}
                  d={`M${130 + 50 * Math.cos(kat)} ${104 + 50 * Math.sin(kat)}L${130 + 64 * Math.cos(kat)} ${104 + 64 * Math.sin(kat)}`}
                />
              );
            })}
          </g>
          <circle cx="130" cy="104" r="40" fill={c} style={CIEN} />
          <circle cx="118" cy="92" r="12" fill="#fff" opacity="0.4" />
          <path
            d="M290 146c-4 22 8 34 0 62"
            fill="none"
            stroke={SREDNI}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <ellipse cx="290" cy="94" rx="36" ry="46" fill={a} style={CIEN} />
          <path d="M284 140l6 10 6-10z" fill={NIEBIESKI} />
          <ellipse
            cx="276"
            cy="76"
            rx="8"
            ry="14"
            transform="rotate(20 276 76)"
            fill="#fff"
            opacity="0.4"
          />
          <Karta x={150} y={150} w={100} h={50} r={25} />
          <rect x="176" y="170" width="48" height="8" rx="4" fill={SREDNI} />
        </>
      );
    // Lipiec: lody.
    case 6:
      return (
        <>
          <Tlo />
          <Karta x={110} y={20} w={180} h={200} r={14} />
          <path d="M168 120h64l-32 88z" fill="#f2c27b" style={CIEN} />
          <path
            d="M178 128l22 70M200 124l-14 70M222 128l-22 70"
            stroke="#d99d4c"
            strokeWidth="2"
            opacity="0.55"
          />
          <g style={CIEN}>
            <circle cx="182" cy="104" r="30" fill={a} />
            <circle cx="220" cy="98" r="28" fill={b} />
            <circle cx="200" cy="68" r="26" fill={c} />
          </g>
          <circle cx="193" cy="58" r="8" fill="#fff" opacity="0.4" />
          <circle cx="170" cy="94" r="8" fill="#fff" opacity="0.35" />
          <circle cx="60" cy="90" r="5" fill={SREDNI} />
          <circle cx="340" cy="160" r="5" fill={SREDNI} />
        </>
      );
    // Sierpień: walizka.
    case 7:
      return (
        <>
          <Tlo a={[60, 50]} b={[346, 204]} />
          <path
            d="M172 88V68a12 12 0 0 1 12-12h32a12 12 0 0 1 12 12v20"
            fill="none"
            stroke={NIEBIESKI}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <rect
            x="108"
            y="86"
            width="184"
            height="116"
            rx="16"
            fill={a}
            style={CIEN}
          />
          <rect
            x="148"
            y="86"
            width="14"
            height="116"
            fill="#fff"
            opacity="0.28"
          />
          <rect
            x="238"
            y="86"
            width="14"
            height="116"
            fill="#fff"
            opacity="0.28"
          />
          <rect x="186" y="128" width="28" height="18" rx="5" fill="#fff" />
          <rect
            x="132"
            y="202"
            width="14"
            height="10"
            rx="5"
            fill={NIEBIESKI}
          />
          <rect
            x="254"
            y="202"
            width="14"
            height="10"
            rx="5"
            fill={NIEBIESKI}
          />
          <Karta x={42} y={120} w={56} h={56} r={10} />
          <circle cx="70" cy="148" r="14" fill={c} />
          <Karta x={306} y={44} w={56} h={44} r={10} />
          <path
            d="M318 76l12-16 10 12 8-8"
            fill="none"
            stroke={NIEBIESKI}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      );
    // Wrzesień: stos książek i ołówek.
    case 8:
      return (
        <>
          <Tlo />
          <g style={CIEN}>
            <rect x="96" y="160" width="208" height="38" rx="8" fill={a} />
            <rect x="116" y="120" width="170" height="38" rx="8" fill={b} />
            <rect
              x="104"
              y="80"
              width="190"
              height="38"
              rx="8"
              fill={NIEBIESKI}
            />
          </g>
          <rect
            x="116"
            y="174"
            width="120"
            height="8"
            rx="4"
            fill="#fff"
            opacity="0.7"
          />
          <rect
            x="136"
            y="134"
            width="90"
            height="8"
            rx="4"
            fill="#fff"
            opacity="0.8"
          />
          <rect
            x="124"
            y="94"
            width="110"
            height="8"
            rx="4"
            fill="#fff"
            opacity="0.7"
          />
          <g transform="rotate(32 330 100)" style={CIEN}>
            <rect x="320" y="30" width="20" height="100" rx="4" fill={c} />
            <path d="M320 130h20l-10 22z" fill="#f2d9b0" />
            <path d="M326 144h8l-4 8z" fill="#3b3b3b" />
            <rect
              x="320"
              y="30"
              width="20"
              height="14"
              rx="4"
              fill={NIEBIESKI}
            />
          </g>
        </>
      );
    // Październik: kawa.
    case 9:
      return (
        <>
          <Tlo a={[60, 50]} b={[346, 204]} />
          <path
            d="M170 66c-8 12 8 18 0 30M200 58c-8 12 8 18 0 30M230 66c-8 12 8 18 0 30"
            fill="none"
            stroke={SREDNI}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <g style={CIEN}>
            <path
              d="M126 106h148v44a64 64 0 0 1-64 64h-20a64 64 0 0 1-64-64z"
              fill={a}
            />
            <path
              d="M274 122h14a24 24 0 0 1 0 48h-18"
              fill="none"
              stroke={NIEBIESKI}
              strokeWidth="10"
              strokeLinecap="round"
            />
            <ellipse
              cx="200"
              cy="222"
              rx="104"
              ry="10"
              fill="#fff"
              stroke={LINIA}
            />
          </g>
          <ellipse cx="200" cy="106" rx="74" ry="10" fill={pal.glowny[1]} />
          <path
            d="M150 128c-4 16 0 32 12 44"
            fill="none"
            stroke="#fff"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.35"
          />
          <Karta x={36} y={80} w={62} h={50} r={10} />
          <path
            d="M67 118c-14-6-16-22-4-30 6 8 16 8 20 18-2 8-8 12-16 12z"
            fill={c}
          />
        </>
      );
    // Listopad: torba z metką i procentem.
    case 10:
      return (
        <>
          <Tlo />
          <path
            d="M170 96V84a30 30 0 0 1 60 0v12"
            fill="none"
            stroke={NIEBIESKI}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <path
            d="M128 96h144l10 108a10 10 0 0 1-10 10H128a10 10 0 0 1-10-10z"
            fill={a}
            style={CIEN}
          />
          <circle cx="170" cy="96" r="6" fill="#fff" />
          <circle cx="230" cy="96" r="6" fill="#fff" />
          <circle
            cx="178"
            cy="148"
            r="12"
            fill="none"
            stroke="#fff"
            strokeWidth="6"
          />
          <circle
            cx="222"
            cy="184"
            r="12"
            fill="none"
            stroke="#fff"
            strokeWidth="6"
          />
          <path
            d="M232 138l-64 56"
            stroke="#fff"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <g transform="rotate(14 330 90)">
            <Karta x={296} y={52} w={68} h={76} r={10} />
            <circle cx="330" cy="68" r="6" fill={LINIA} />
            <rect x="312" y="86" width="36" height="8" rx="4" fill={c} />
            <rect x="312" y="102" width="26" height="6" rx="3" fill={SZARY} />
          </g>
        </>
      );
    // Grudzień: choinka.
    default:
      return (
        <>
          <Tlo a={[60, 50]} b={[346, 204]} />
          <g style={CIEN}>
            <path
              d="M200 40l52 60h-24l40 50h-34l36 46H130l36-46h-34l40-50h-24z"
              fill={a}
            />
            <rect
              x="188"
              y="196"
              width="24"
              height="22"
              rx="4"
              fill="#b87c3d"
            />
          </g>
          <polygon points={punkty_gwiazdki(200, 38, 16)} fill={c} />
          <circle cx="188" cy="112" r="6" fill="#fff" />
          <circle cx="214" cy="140" r="6" fill={c} />
          <circle cx="182" cy="166" r="6" fill={c} />
          <circle cx="222" cy="184" r="6" fill="#fff" />
          <Karta x={50} y={150} w={64} h={56} r={8} />
          <rect x="78" y="150" width="8" height="56" fill={NIEBIESKI} />
          <rect x="50" y="172" width="64" height="8" fill={NIEBIESKI} />
          <Karta x={290} y={60} w={60} h={50} r={8} />
          <Paski x={302} y={74} szerokosci={[36, 28]} />
        </>
      );
  }
}

export function IlustracjaMiesiaca({
  numer,
  className = "",
}: {
  numer: number;
  className?: string;
}) {
  const pal = PALETY[numer] ?? PALETY[0];
  return (
    <div
      className={`relative flex h-56 items-center justify-center overflow-hidden ${className}`}
      style={{ backgroundColor: pal.tlo }}
    >
      <svg aria-hidden="true" viewBox="0 0 400 240" className="h-full w-full">
        <Gradienty numer={numer} pal={pal} />
        <Rysunek numer={numer} pal={pal} />
      </svg>
    </div>
  );
}
