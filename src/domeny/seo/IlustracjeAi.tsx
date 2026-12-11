import { Karta, NIEBIESKI, JASNY, SREDNI, LINIA, SZARY, CIEN, PoleIlustracji, type TloPola, punkty_gwiazdki } from './StylIlustracji';

// Szesc rysunkow do sygnalow widocznosci w AI (kolejnosc jak w tresci): 0 - te same dane wszedzie, 1 - wizytowka w Bing, 2 - swieze opinie,
// 3 - wzmianki w innych miejscach, 4 - strona odpowiadajaca na pytania, 5 - robot AI wchodzacy na strone. Styl i pole 400 x 240 jak w poradniku.
function Rysunek({ numer }: { numer: number }) {
  switch (numer) {
    // Ta sama wizytowka (trzy kreski: nazwa, adres, telefon) w trzech miejscach, polaczona znakiem rownosci.
    case 0:
      return (
        <>
          <circle cx="60" cy="50" r="60" fill={JASNY} />
          <circle cx="346" cy="204" r="56" fill={JASNY} />
          {[26, 152, 278].map((x, n) => {
            const srodek = n === 1;
            return (
              <g key={x}>
                <Karta x={x} y={srodek ? 44 : 66} w={96} h={srodek ? 152 : 108} />
                <rect x={x + 14} y={srodek ? 64 : 82} width="52" height="9" rx="4.5" fill={srodek ? NIEBIESKI : SREDNI} />
                <rect x={x + 14} y={srodek ? 88 : 102} width="68" height="6" rx="3" fill={SZARY} />
                <rect x={x + 14} y={srodek ? 104 : 116} width="60" height="6" rx="3" fill={SZARY} />
                <rect x={x + 14} y={srodek ? 128 : 136} width="44" height="6" rx="3" fill={srodek ? SREDNI : SZARY} />
              </g>
            );
          })}
          {[137, 263].map((x) => (
            <g key={x}>
              <circle cx={x} cy="120" r="11" fill={NIEBIESKI} />
              <path d={`M${x - 5} 117h10M${x - 5} 123h10`} stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          ))}
        </>
      );
    // Mapa z pinezka, a za nia druga wizytowka (Bing) z znakiem potwierdzenia.
    case 1:
      return (
        <>
          <circle cx="64" cy="204" r="58" fill={JASNY} />
          <circle cx="340" cy="48" r="62" fill={JASNY} />
          <Karta x={34} y={50} w={210} h={150} />
          <path d="M34 120h210M110 50v150M176 50v150" stroke={LINIA} strokeWidth="2.5" fill="none" />
          <path d="M139 92a22 22 0 0 1 22 22c0 16-22 40-22 40s-22-24-22-40a22 22 0 0 1 22-22z" transform="translate(-10 -8)" fill={NIEBIESKI} />
          <circle cx="129" cy="98" r="8" fill="#fff" />
          <Karta x={206} y={92} w={160} h={110} />
          <rect x="224" y="110" width="80" height="9" rx="4.5" fill={SREDNI} />
          <rect x="224" y="128" width="116" height="6" rx="3" fill={SZARY} />
          <rect x="224" y="142" width="96" height="6" rx="3" fill={SZARY} />
          <circle cx="346" cy="92" r="16" fill={NIEBIESKI} style={CIEN} />
          <path d="M339 92l5 5 9-10" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    // Gwiazdki i dwie opinie, nowsza oznaczona niebieska etykieta.
    case 2:
      return (
        <>
          <circle cx="342" cy="50" r="62" fill={JASNY} />
          <circle cx="58" cy="204" r="54" fill={JASNY} />
          <Karta x={44} y={28} w={312} h={70} />
          {[0, 1, 2, 3].map((n) => (
            <polygon key={n} points={punkty_gwiazdki(84 + n * 34, 63, 13)} fill={NIEBIESKI} />
          ))}
          <polygon points={punkty_gwiazdki(220, 63, 13)} fill={SREDNI} />
          <rect x="268" y="56" width="68" height="14" rx="7" fill={JASNY} stroke={LINIA} />
          <Karta x={44} y={112} w={312} h={52} />
          <circle cx="76" cy="138" r="12" fill={SREDNI} />
          <rect x="100" y="128" width="120" height="8" rx="4" fill={SZARY} />
          <rect x="100" y="142" width="170" height="6" rx="3" fill={SZARY} />
          <rect x="290" y="127" width="48" height="22" rx="11" fill={NIEBIESKI} />
          <Karta x={44} y={176} w={312} h={42} />
          <circle cx="76" cy="197" r="10" fill={SZARY} />
          <rect x="100" y="189" width="130" height="7" rx="3.5" fill={SZARY} />
          <rect x="100" y="202" width="90" height="6" rx="3" fill={SZARY} />
        </>
      );
    // Firma w srodku i trzy zrodla wokol niej (katalog, portal, serwis z opiniami).
    case 3:
      return (
        <>
          <circle cx="62" cy="52" r="60" fill={JASNY} />
          <circle cx="344" cy="204" r="56" fill={JASNY} />
          <path d="M200 120L84 58M200 120L316 58M200 120v62" stroke={SREDNI} strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <Karta x={36} y={28} w={96} h={60} />
          <rect x="50" y="42" width="52" height="8" rx="4" fill={NIEBIESKI} />
          <rect x="50" y="58" width="68" height="6" rx="3" fill={SZARY} />
          <rect x="50" y="70" width="44" height="6" rx="3" fill={SZARY} />
          <Karta x={268} y={28} w={96} h={60} />
          <rect x="282" y="42" width="40" height="8" rx="4" fill={SREDNI} />
          <rect x="282" y="58" width="68" height="6" rx="3" fill={SZARY} />
          <rect x="282" y="70" width="56" height="6" rx="3" fill={SZARY} />
          <Karta x={152} y={172} w={96} h={52} />
          <polygon points={punkty_gwiazdki(176, 192, 8)} fill={NIEBIESKI} />
          <polygon points={punkty_gwiazdki(200, 192, 8)} fill={NIEBIESKI} />
          <polygon points={punkty_gwiazdki(224, 192, 8)} fill={SREDNI} />
          <rect x="168" y="206" width="64" height="6" rx="3" fill={SZARY} />
          <circle cx="200" cy="120" r="30" fill={NIEBIESKI} style={CIEN} />
          <path d="M186 128v-14l14-10 14 10v14z" fill="#fff" />
          <rect x="196" y="118" width="8" height="10" rx="2" fill={NIEBIESKI} />
        </>
      );
    // Strona z naglowkiem i pytanie klienta z krotka odpowiedzia.
    case 4:
      return (
        <>
          <circle cx="344" cy="52" r="62" fill={JASNY} />
          <circle cx="58" cy="206" r="54" fill={JASNY} />
          <Karta x={34} y={28} w={170} h={188} />
          <rect x="50" y="46" width="110" height="12" rx="6" fill={NIEBIESKI} />
          <rect x="50" y="72" width="136" height="6" rx="3" fill={SZARY} />
          <rect x="50" y="86" width="120" height="6" rx="3" fill={SZARY} />
          <rect x="50" y="110" width="80" height="9" rx="4.5" fill={SREDNI} />
          <rect x="50" y="128" width="136" height="6" rx="3" fill={SZARY} />
          <rect x="50" y="142" width="104" height="6" rx="3" fill={SZARY} />
          <rect x="50" y="166" width="70" height="9" rx="4.5" fill={SREDNI} />
          <rect x="50" y="184" width="120" height="6" rx="3" fill={SZARY} />
          <Karta x={226} y={44} w={140} h={42} r={21} />
          <circle cx="250" cy="65" r="11" fill={NIEBIESKI} />
          <path d="M246.5 61.5a3.6 3.6 0 1 1 5.2 3.2c-1.2.7-1.7 1.4-1.7 2.6" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="250" cy="72" r="1.2" fill="#fff" />
          <rect x="270" y="60" width="80" height="8" rx="4" fill={SZARY} />
          <Karta x={226} y={104} w={140} h={84} />
          <rect x="242" y="120" width="104" height="8" rx="4" fill={NIEBIESKI} />
          <rect x="242" y="138" width="108" height="6" rx="3" fill={SREDNI} />
          <rect x="242" y="152" width="84" height="6" rx="3" fill={SZARY} />
          <circle cx="344" cy="188" r="14" fill={NIEBIESKI} style={CIEN} />
          <path d="M337 188l5 5 9-10" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    // Plik robots.txt z pozwoleniem i robot AI wchodzacy do strony.
    default:
      return (
        <>
          <circle cx="62" cy="52" r="60" fill={JASNY} />
          <circle cx="344" cy="204" r="58" fill={JASNY} />
          <Karta x={34} y={34} w={160} h={172} />
          <rect x="50" y="52" width="70" height="9" rx="4.5" fill={NIEBIESKI} />
          <rect x="50" y="76" width="126" height="6" rx="3" fill={SZARY} />
          <rect x="50" y="90" width="100" height="6" rx="3" fill={SZARY} />
          <rect x="50" y="104" width="116" height="6" rx="3" fill={SZARY} />
          <rect x="50" y="128" width="126" height="6" rx="3" fill={SREDNI} />
          <rect x="50" y="142" width="90" height="6" rx="3" fill={SZARY} />
          <circle cx="164" cy="180" r="14" fill={NIEBIESKI} />
          <path d="M157 180l5 5 9-10" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M262 120H214m12-12l-12 12 12 12" fill="none" stroke={NIEBIESKI} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M310 60v18" stroke={NIEBIESKI} strokeWidth="4" strokeLinecap="round" />
          <circle cx="310" cy="54" r="7" fill={NIEBIESKI} />
          <rect x="266" y="78" width="88" height="76" rx="22" fill={NIEBIESKI} style={CIEN} />
          <circle cx="290" cy="110" r="9" fill="#fff" />
          <circle cx="330" cy="110" r="9" fill="#fff" />
          <circle cx="292" cy="111" r="4" fill={NIEBIESKI} />
          <circle cx="328" cy="111" r="4" fill={NIEBIESKI} />
          <rect x="294" y="132" width="32" height="6" rx="3" fill="#fff" opacity="0.8" />
        </>
      );
  }
}

export function IlustracjaAi({ numer, className = '', tlo }: { numer: number; className?: string; tlo?: TloPola }) {
  return (
    <PoleIlustracji className={className} tlo={tlo}>
      <Rysunek numer={numer} />
    </PoleIlustracji>
  );
}
