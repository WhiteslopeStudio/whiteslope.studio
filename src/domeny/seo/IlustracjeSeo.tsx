import { Karta, NIEBIESKI, JASNY, SREDNI, LINIA, SZARY, CIEN, PoleIlustracji, type TloPola, punkty_gwiazdki } from './StylIlustracji';

// Trzy rysunki do krokow poradnika wizytowki, w stylu rysunkow podstaw SEO strony (pole 400 x 240, bez tekstu w grafice):
// 0 - karta wizytowki z kategoriami i opisem, 1 - gwiazdki z opinia i odpowiedzia, 2 - zdjecia, zegar z godzinami i post.
function Rysunek({ numer }: { numer: number }) {
  switch (numer) {
    case 0:
      return (
        <>
          <circle cx="338" cy="48" r="64" fill={JASNY} />
          <circle cx="60" cy="204" r="56" fill={JASNY} />
          <Karta x={60} y={26} w={280} h={188} />
          <circle cx="98" cy="62" r="16" fill={NIEBIESKI} />
          <rect x="126" y="50" width="120" height="10" rx="5" fill={SZARY} />
          <rect x="126" y="68" width="80" height="6" rx="3" fill={SREDNI} />
          <rect x="80" y="100" width="80" height="22" rx="11" fill={NIEBIESKI} />
          <rect x="168" y="100" width="64" height="22" rx="11" fill={SREDNI} />
          <rect x="240" y="100" width="64" height="22" rx="11" fill={JASNY} stroke={LINIA} />
          <rect x="80" y="146" width="236" height="6" rx="3" fill={SZARY} />
          <rect x="80" y="162" width="200" height="6" rx="3" fill={SZARY} />
          <rect x="80" y="178" width="140" height="6" rx="3" fill={SZARY} />
        </>
      );
    case 1:
      return (
        <>
          <circle cx="62" cy="50" r="62" fill={JASNY} />
          <circle cx="344" cy="204" r="58" fill={JASNY} />
          <Karta x={40} y={26} w={250} h={92} />
          {[0, 1, 2, 3].map((n) => (
            <polygon key={n} points={punkty_gwiazdki(68 + n * 32, 54, 12)} fill={NIEBIESKI} />
          ))}
          <polygon points={punkty_gwiazdki(196, 54, 12)} fill={SREDNI} />
          <rect x="58" y="78" width="200" height="6" rx="3" fill={SZARY} />
          <rect x="58" y="92" width="140" height="6" rx="3" fill={SZARY} />
          <Karta x={110} y={134} w={250} h={78} />
          <circle cx="140" cy="164" r="12" fill={NIEBIESKI} />
          <path d="M136 164l3 3 6-7" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="162" y="156" width="110" height="8" rx="4" fill={NIEBIESKI} />
          <rect x="130" y="184" width="200" height="6" rx="3" fill={SREDNI} />
          <rect x="130" y="198" width="150" height="6" rx="3" fill={SZARY} />
        </>
      );
    default:
      return (
        <>
          <circle cx="340" cy="50" r="64" fill={JASNY} />
          <circle cx="56" cy="206" r="54" fill={JASNY} />
          <Karta x={36} y={30} w={206} h={106} />
          {[0, 1, 2].map((n) => (
            <g key={n}>
              <rect x={50 + n * 64} y="44" width="56" height="52" rx="6" fill={SREDNI} />
              <path d={`M${50 + n * 64} 88l16-16 12 10 10-8 18 14v4a6 6 0 0 1-6 6H${56 + n * 64}a6 6 0 0 1-6-6z`} fill="#fff" opacity="0.7" />
              <circle cx={66 + n * 64} cy="58" r="5" fill="#fff" />
            </g>
          ))}
          <rect x="50" y="108" width="110" height="8" rx="4" fill={NIEBIESKI} />
          <rect x="50" y="122" width="80" height="6" rx="3" fill={SZARY} />
          <circle cx="304" cy="84" r="46" fill="#fff" stroke={LINIA} style={CIEN} />
          <path d="M304 52v32l22 14" fill="none" stroke={NIEBIESKI} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="304" cy="84" r="4" fill={NIEBIESKI} />
          <Karta x={36} y={156} w={328} h={58} />
          <rect x="52" y="170" width="32" height="30" rx="6" fill={SREDNI} />
          <rect x="98" y="172" width="120" height="8" rx="4" fill={NIEBIESKI} />
          <rect x="98" y="188" width="170" height="6" rx="3" fill={SZARY} />
          <rect x="292" y="174" width="56" height="22" rx="11" fill={JASNY} stroke={LINIA} />
        </>
      );
  }
}

export function IlustracjaKroku({ numer, className = '', tlo }: { numer: number; className?: string; tlo?: TloPola }) {
  return (
    <PoleIlustracji className={className} tlo={tlo}>
      <Rysunek numer={numer} />
    </PoleIlustracji>
  );
}
