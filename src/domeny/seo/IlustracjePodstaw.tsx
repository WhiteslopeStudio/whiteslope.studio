// Ilustracje do osmiu podstaw SEO strony (jedna na pole), w tym samym stylu co ilustracje etapow wspolpracy:
// biale karty z cieniem, jasne kola w tle, niebieski akcent marki. Pole rysunku 400 x 240, bez tekstu w grafice.
import { Karta, NIEBIESKI, JASNY, SREDNI, LINIA, SZARY, CIEN, PoleIlustracji, type TloPola } from './StylIlustracji';

function Rysunek({ numer }: { numer: number }) {
  switch (numer) {
    // 1: dwie podstrony, kazda z wlasna fraza (osobny tytul), a miedzy nimi znak rozdzielenia.
    case 0:
      return (
        <>
          <circle cx="344" cy="46" r="66" fill={JASNY} />
          <circle cx="56" cy="204" r="54" fill={JASNY} />
          <Karta x={36} y={44} w={150} h={152} />
          <Karta x={214} y={44} w={150} h={152} />
          <rect x="54" y="66" width="86" height="8" rx="4" fill={NIEBIESKI} />
          <rect x="54" y="90" width="110" height="6" rx="3" fill={SREDNI} />
          <rect x="54" y="104" width="96" height="6" rx="3" fill={SZARY} />
          <rect x="54" y="118" width="104" height="6" rx="3" fill={SZARY} />
          <rect x="232" y="66" width="70" height="8" rx="4" fill={NIEBIESKI} />
          <rect x="232" y="90" width="110" height="6" rx="3" fill={SREDNI} />
          <rect x="232" y="104" width="90" height="6" rx="3" fill={SZARY} />
          <rect x="232" y="118" width="100" height="6" rx="3" fill={SZARY} />
          <circle cx="200" cy="120" r="16" fill={NIEBIESKI} />
          <path d="M193 120h14m-5-5l5 5-5 5" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    // 2: wynik wyszukiwania - tytul i opis.
    case 1:
      return (
        <>
          <circle cx="62" cy="50" r="62" fill={JASNY} />
          <circle cx="352" cy="206" r="56" fill={JASNY} />
          <Karta x={50} y={40} w={300} h={160} />
          <rect x="72" y="62" width="70" height="6" rx="3" fill={SZARY} />
          <rect x="72" y="80" width="200" height="12" rx="6" fill={NIEBIESKI} />
          <rect x="72" y="104" width="256" height="6" rx="3" fill={SREDNI} />
          <rect x="72" y="118" width="226" height="6" rx="3" fill={SREDNI} />
          <rect x="72" y="132" width="150" height="6" rx="3" fill={SZARY} />
          <rect x="72" y="156" width="70" height="6" rx="3" fill={SZARY} />
          <rect x="72" y="172" width="170" height="10" rx="5" fill={SREDNI} />
        </>
      );
    // 3: jeden glowny naglowek i podnaglowki.
    case 2:
      return (
        <>
          <circle cx="340" cy="52" r="64" fill={JASNY} />
          <circle cx="58" cy="206" r="54" fill={JASNY} />
          <Karta x={70} y={26} w={260} h={188} />
          <rect x="92" y="48" width="170" height="16" rx="8" fill={NIEBIESKI} />
          <rect x="92" y="78" width="216" height="6" rx="3" fill={SZARY} />
          <rect x="92" y="92" width="190" height="6" rx="3" fill={SZARY} />
          <rect x="92" y="116" width="100" height="10" rx="5" fill={SREDNI} />
          <rect x="92" y="134" width="206" height="6" rx="3" fill={SZARY} />
          <rect x="92" y="148" width="170" height="6" rx="3" fill={SZARY} />
          <rect x="92" y="172" width="86" height="10" rx="5" fill={SREDNI} />
          <rect x="92" y="190" width="150" height="6" rx="3" fill={SZARY} />
        </>
      );
    // 4: czytelny adres.
    case 3:
      return (
        <>
          <circle cx="60" cy="48" r="60" fill={JASNY} />
          <circle cx="346" cy="204" r="58" fill={JASNY} />
          <Karta x={34} y={84} w={332} h={72} r={36} />
          <circle cx="72" cy="120" r="14" fill={SREDNI} />
          <rect x="100" y="114" width="60" height="12" rx="6" fill={SZARY} />
          <rect x="168" y="114" width="14" height="12" rx="6" fill={SREDNI} />
          <rect x="190" y="114" width="96" height="12" rx="6" fill={NIEBIESKI} />
          <circle cx="332" cy="120" r="14" fill={JASNY} stroke={LINIA} />
          <path d="M325 120h14" stroke={NIEBIESKI} strokeWidth="2.2" strokeLinecap="round" />
        </>
      );
    // 5: strona na telefonie.
    case 4:
      return (
        <>
          <circle cx="330" cy="50" r="64" fill={JASNY} />
          <circle cx="64" cy="204" r="56" fill={JASNY} />
          <Karta x={140} y={14} w={120} h={212} r={18} />
          <rect x="176" y="26" width="48" height="6" rx="3" fill={SZARY} />
          <rect x="156" y="46" width="88" height="46" rx="6" fill={SREDNI} />
          <rect x="156" y="104" width="88" height="8" rx="4" fill={NIEBIESKI} />
          <rect x="156" y="122" width="70" height="6" rx="3" fill={SZARY} />
          <rect x="156" y="136" width="82" height="6" rx="3" fill={SZARY} />
          <rect x="156" y="158" width="88" height="24" rx="12" fill={NIEBIESKI} />
          <circle cx="292" cy="150" r="30" fill="#fff" stroke={LINIA} style={CIEN} />
          <path d="M292 132v18l12 8" fill="none" stroke={NIEBIESKI} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    // 6: bezpieczne polaczenie (https i klodka).
    case 5:
      return (
        <>
          <circle cx="64" cy="52" r="62" fill={JASNY} />
          <circle cx="342" cy="204" r="58" fill={JASNY} />
          <Karta x={46} y={44} w={308} h={44} r={22} />
          <rect x="64" y="58" width="16" height="16" rx="8" fill={NIEBIESKI} />
          <rect x="92" y="62" width="150" height="8" rx="4" fill={SZARY} />
          <Karta x={136} y={112} w={128} h={96} />
          <rect x="164" y="146" width="72" height="50" rx="8" fill={NIEBIESKI} />
          <path d="M174 146v-14a26 26 0 0 1 52 0v14" fill="none" stroke={NIEBIESKI} strokeWidth="6" strokeLinecap="round" />
          <circle cx="200" cy="168" r="6" fill="#fff" />
        </>
      );
    // 7: mapa strony i Search Console.
    case 6:
      return (
        <>
          <circle cx="340" cy="50" r="62" fill={JASNY} />
          <circle cx="60" cy="204" r="56" fill={JASNY} />
          <path d="M200 70v34M92 104h216M92 104v30M200 104v30M308 104v30" fill="none" stroke={SREDNI} strokeWidth="2.5" strokeLinecap="round" />
          <Karta x={150} y={28} w={100} h={42} r={8} />
          <rect x="168" y="45" width="64" height="8" rx="4" fill={NIEBIESKI} />
          <Karta x={42} y={134} w={100} h={42} r={8} />
          <rect x="60" y="151" width="64" height="8" rx="4" fill={SZARY} />
          <Karta x={150} y={134} w={100} h={42} r={8} />
          <rect x="168" y="151" width="64" height="8" rx="4" fill={SREDNI} />
          <Karta x={258} y={134} w={100} h={42} r={8} />
          <rect x="276" y="151" width="64" height="8" rx="4" fill={SZARY} />
          <circle cx="200" cy="206" r="14" fill={NIEBIESKI} />
          <path d="M193 206l5 5 9-10" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      );
    // 8: zdjecie z opisem i link do oferty.
    default:
      return (
        <>
          <circle cx="62" cy="50" r="62" fill={JASNY} />
          <circle cx="344" cy="206" r="56" fill={JASNY} />
          <Karta x={40} y={36} w={190} h={168} />
          <rect x="56" y="52" width="158" height="86" rx="6" fill={SREDNI} />
          <path d="M56 124l42-36 34 28 24-18 58 40v8H56z" fill="#fff" opacity="0.7" />
          <circle cx="92" cy="76" r="10" fill="#fff" />
          <rect x="56" y="152" width="110" height="8" rx="4" fill={NIEBIESKI} />
          <rect x="56" y="170" width="140" height="6" rx="3" fill={SZARY} />
          <path d="M240 120h74m-14-14l14 14-14 14" fill="none" stroke={NIEBIESKI} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <Karta x={306} y={96} w={64} h={48} r={8} />
          <rect x="318" y="114" width="40" height="8" rx="4" fill={NIEBIESKI} />
        </>
      );
  }
}

export function IlustracjaPodstawy({ numer, tlo }: { numer: number; tlo?: TloPola }) {
  return (
    <PoleIlustracji tlo={tlo}>
      <Rysunek numer={numer} />
    </PoleIlustracji>
  );
}
