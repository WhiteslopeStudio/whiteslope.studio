import './ikony.css';

// Wlasne ikony krokow procesu. Kazda jest rysowana na polu 48x48, jest zawsze widoczna w calosci,
// a ruszaja sie tylko jej czesci (klasy .ik-* w ikony.css).
// "var(--ik-tlo)" to kolor kolka pod ikona: dzieki niemu elementy z przodu zaslaniaja te z tylu.
const TLO = 'var(--ik-tlo, #fff)';
const MIEKKIE = { fill: 'currentColor', fillOpacity: 0.16 } as const;
const PELNE = { fill: 'currentColor', stroke: 'none' } as const;

const opoznienie = (sekundy: number) => ({ animationDelay: `${sekundy}s` });

const RYSUNKI = {
  rozmowa: (
    <>
      <path className="ik-unoszenie" {...MIEKKIE} d="M9 7h19a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H15l-8 6v-6.5A5 5 0 0 1 4 20v-8a5 5 0 0 1 5-5z" />
      <g className="ik-unoszenie" style={opoznienie(-1.4)}>
        <path fill={TLO} d="M23 19h16a5 5 0 0 1 5 5v8a5 5 0 0 1-3 4.5V43l-8-6H23a5 5 0 0 1-5-5v-8a5 5 0 0 1 5-5z" />
        {[25, 31, 37].map((x, numer) => (
          <circle key={x} className="ik-kropka" style={opoznienie(numer * 0.18)} cx={x} cy="28" r="2" {...PELNE} />
        ))}
      </g>
    </>
  ),
  struktura: (
    <>
      <rect x="5" y="7" width="38" height="34" rx="6" />
      <path d="M5 16h38" />
      <circle cx="11" cy="11.5" r="1.4" {...PELNE} />
      <circle cx="16" cy="11.5" r="1.4" {...PELNE} />
      <rect className="ik-z-dolu" x="11" y="22" width="11" height="13" rx="2.5" {...MIEKKIE} />
      <rect className="ik-z-prawej" x="27" y="22" width="10" height="4.5" rx="2" {...MIEKKIE} />
      <rect className="ik-z-prawej" style={opoznienie(0.25)} x="27" y="30.5" width="10" height="4.5" rx="2" {...MIEKKIE} />
    </>
  ),
  zdjecie: (
    <>
      <rect x="5" y="8" width="38" height="32" rx="6" />
      <circle className="ik-slonce" cx="16" cy="18" r="3.6" {...MIEKKIE} />
      <path {...MIEKKIE} d="M7 37l11-12 8 8 6-6 10 10c-1 2-3 3-5 3H12c-2 0-4-1-5-3z" />
      <path className="ik-blysk" d="M33 12v8M29 16h8" />
    </>
  ),
  krzywa: (
    <>
      <path {...MIEKKIE} stroke="none" d="M8 37C13 11 35 11 40 37z" />
      <path d="M8 37C13 11 35 11 40 37" />
      <g className="ik-uchwyt">
        <path d="M11 17.5h26" />
        <circle cx="10" cy="17.5" r="3" fill={TLO} />
        <circle cx="38" cy="17.5" r="3" fill={TLO} />
      </g>
      <rect x="20.5" y="14" width="7" height="7" rx="1.5" {...PELNE} />
      <rect x="4.5" y="34" width="7" height="7" rx="1.5" fill={TLO} />
      <rect x="36.5" y="34" width="7" height="7" rx="1.5" fill={TLO} />
    </>
  ),
  rakieta: (
    <>
      <g className="ik-lot">
        <path className="ik-plomien" {...MIEKKIE} d="M19.5 33c0 4.500 2 7.500 4.500 10.500 2.500-3 4.500-6 4.500-10.500z" />
        <path fill={TLO} d="M17 21l-7 7v8l8-5M31 21l7 7v8l-8-5" />
        <path fill={TLO} d="M24 4c7 5.500 10 15 7 29H17c-3-14 0-23.500 7-29z" />
        <circle cx="24" cy="18" r="4" {...MIEKKIE} />
      </g>
      <path className="ik-smuga" d="M8 8v6" />
      <path className="ik-smuga" style={opoznienie(0.6)} d="M40 12v6" />
    </>
  ),
  wzrost: (
    <>
      <rect className="ik-slupek" x="7" y="31" width="8" height="12" rx="2" {...MIEKKIE} />
      <rect className="ik-slupek" style={opoznienie(0.2)} x="20" y="25" width="8" height="18" rx="2" {...MIEKKIE} />
      <rect className="ik-slupek" style={opoznienie(0.4)} x="33" y="19" width="8" height="24" rx="2" {...MIEKKIE} />
      <g className="ik-strzalka">
        <path d="M7 21l11-9 7 5L39 6" />
        <path d="M31 5h9v9" />
      </g>
    </>
  ),
  lupa: (
    <g className="ik-szukanie">
      <circle cx="21" cy="21" r="14" {...MIEKKIE} />
      <path d="M13.500 19a8 8 0 0 1 6-6" />
      <path d="M31.500 31.500L42 42" strokeWidth="5" />
    </g>
  ),
  plan: (
    <>
      <rect x="9" y="9" width="30" height="35" rx="5" />
      <rect x="17" y="4" width="14" height="9" rx="3" fill={TLO} />
      {[21, 29, 37].map((y, numer) => (
        <g key={y}>
          <path className="ik-ptaszek" style={opoznienie(numer * 0.35)} d={`M15 ${y}l2.500 2.500 4.500-5`} />
          <path d={`M26 ${y}h7`} strokeOpacity="0.45" />
        </g>
      ))}
    </>
  ),
  kamera: (
    <>
      <path className="ik-obiektyw" {...MIEKKIE} d="M32 22l12-7v19l-12-7z" />
      <rect x="4" y="12" width="28" height="25" rx="6" />
      <circle className="ik-nagrywanie" cx="12" cy="20" r="3" {...PELNE} />
      <circle className="ik-puls" cx="21" cy="28" r="4.500" {...MIEKKIE} />
    </>
  ),
  montaz: (
    <>
      <rect x="5" y="7" width="38" height="13" rx="3" />
      <path d="M17.700 7v13M30.300 7v13" />
      <rect className="ik-klip-lewy" x="5" y="29" width="17" height="11" rx="3" {...MIEKKIE} />
      <rect className="ik-klip-prawy" x="26" y="29" width="17" height="11" rx="3" {...MIEKKIE} />
      <g className="ik-glowica">
        <path d="M24 22v22" />
        <path d="M20.500 22h7L24 26z" fill="currentColor" />
      </g>
    </>
  ),
  wysylka: (
    <>
      <g className="ik-samolot">
        <path {...MIEKKIE} d="M43 6L8 20l14 6 6 15z" />
        <path d="M22 26L43 6" />
      </g>
      <path className="ik-slad" d="M5 43l9-9M5 34l4-4M15 44l4-4" />
    </>
  ),
  scenariusz: (
    <>
      <path d="M15 24h8V12h10M23 24v12h10" strokeOpacity="0.35" />
      <path className="ik-przeplyw" d="M15 24h8V12h10" pathLength="100" />
      <path className="ik-przeplyw" style={opoznienie(0.9)} d="M15 24h8v12h10" pathLength="100" />
      <rect x="4" y="18" width="12" height="12" rx="3.500" {...MIEKKIE} />
      <rect className="ik-puls" x="32" y="6" width="12" height="12" rx="3.500" {...MIEKKIE} />
      <rect className="ik-puls" style={opoznienie(0.9)} x="32" y="30" width="12" height="12" rx="3.500" {...MIEKKIE} />
    </>
  ),
  wtyczka: (
    <>
      <g className="ik-wtyk-lewy">
        <path d="M3 24h6M18 20h4M18 28h4" />
        <rect x="9" y="15" width="9" height="18" rx="3.500" {...MIEKKIE} />
      </g>
      <g className="ik-wtyk-prawy">
        <path d="M45 24h-6" />
        <rect x="28" y="14" width="11" height="20" rx="3.500" {...MIEKKIE} />
      </g>
      <path className="ik-iskra" d="M25 6v5M17 8l3 4M33 8l-3 4M25 42v-5M17 40l3-4M33 40l-3-4" />
    </>
  ),
  kolba: (
    <>
      <path {...MIEKKIE} stroke="none" d="M15.500 29h17l5.500 9.500c1 2-.500 4.500-3 4.500H13c-2.500 0-4-2.500-3-4.500z" />
      <path d="M20 6v13L10 38.500c-1 2 .500 4.500 3 4.500h22c2.500 0 4-2.500 3-4.500L28 19V6M17 6h14" />
      <circle className="ik-babel" cx="20" cy="36" r="2.200" {...PELNE} />
      <circle className="ik-babel" style={opoznienie(0.7)} cx="28" cy="38" r="1.700" {...PELNE} />
      <circle className="ik-babel" style={opoznienie(1.3)} cx="24" cy="32" r="1.500" {...PELNE} />
    </>
  ),
  cel: (
    <>
      <circle cx="22" cy="26" r="17" />
      <circle className="ik-puls" cx="22" cy="26" r="10" {...MIEKKIE} />
      <circle cx="22" cy="26" r="2.500" {...PELNE} />
      <g className="ik-strzala">
        <path d="M22 26L38 10" />
        <path d="M36 5v7h7l-4 4h-7V9z" fill={TLO} />
      </g>
    </>
  ),
  ksiazka: (
    <>
      <path {...MIEKKIE} d="M24 12c-5-4-12-4.500-19-2.500v28c7-2 14-1.500 19 2.500 5-4 12-4.500 19-2.500v-28c-7-2-14-1.500-19 2.500z" />
      <path d="M24 12v28" />
      <path d="M10 18c3-.500 6-.200 9 1M10 25c3-.500 6-.200 9 1" strokeOpacity="0.55" />
      <path className="ik-kartka" fill={TLO} d="M24 12c4-3.500 9-4 15-3v25c-6-1-11-.500-15 3z" />
    </>
  ),
  suwaki: (
    <>
      <path d="M5 11h38M5 24h38M5 37h38" strokeOpacity="0.45" />
      <circle className="ik-galka" cx="16" cy="11" r="5" fill={TLO} />
      <circle className="ik-galka-wstecz" cx="32" cy="24" r="5" fill={TLO} />
      <circle className="ik-galka" style={opoznienie(-1.1)} cx="20" cy="37" r="5" fill={TLO} />
    </>
  ),
  okno: (
    <>
      <rect x="4" y="7" width="36" height="31" rx="6" />
      <path d="M4 16h36M11 24h14M11 30h8" />
      <g className="ik-dymek">
        <path fill={TLO} d="M30 23h10a5 5 0 0 1 5 5v5a5 5 0 0 1-5 5v6l-6-6h-4a5 5 0 0 1-5-5v-5a5 5 0 0 1 5-5z" />
        <circle cx="31" cy="30.500" r="1.800" {...PELNE} />
        <circle cx="39" cy="30.500" r="1.800" {...PELNE} />
      </g>
    </>
  ),
} as const;

export type NazwaIkony = keyof typeof RYSUNKI;

export function IkonaKroku({ nazwa, className }: { nazwa: NazwaIkony; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.4"
      strokeLinecap="round" strokeLinejoin="round" className={`ik overflow-visible ${className ?? ''}`}>
      {RYSUNKI[nazwa]}
    </svg>
  );
}
