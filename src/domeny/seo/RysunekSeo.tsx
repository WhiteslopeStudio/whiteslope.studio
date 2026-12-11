// Rysunek liniowy na tlo sekcji strony SEO: zamiast okien przegladarki (jak na stronach z projektami stron) pokazujemy
// mape z pinezka i oceny firmy ("mapa") albo wyniki wyszukiwania z pozycjami i wykresem wzrostu ("wyniki").
// Jedna cienka linia (1 px, niezalezna od skalowania), kolor linii z koloru tekstu rodzica; akcent w kolorze marki.
// Rodzic musi miec "relative"; rysunek jest dekoracja, wiec nie ma tekstu alternatywnego.
const LINIA = { vectorEffect: 'non-scaling-stroke' as const };

function Gwiazdka({ x, y, r = 9 }: { x: number; y: number; r?: number }) {
  const punkty = Array.from({ length: 10 }, (_, i) => {
    const promien = i % 2 === 0 ? r : r * 0.45;
    const kat = (Math.PI / 5) * i - Math.PI / 2;
    return `${(x + promien * Math.cos(kat)).toFixed(1)},${(y + promien * Math.sin(kat)).toFixed(1)}`;
  });
  return <polygon points={punkty.join(' ')} {...LINIA} />;
}

function Mapa() {
  return (
    <>
      <rect x="40" y="40" width="560" height="440" rx="14" {...LINIA} />
      <path d="M40 150H600M40 290H600M40 390H600M170 40V480M330 40V480M470 40V480" {...LINIA} opacity="0.45" />
      <path d="M40 220C160 200 220 260 330 230S500 180 600 210M250 40C270 140 230 220 250 480" {...LINIA} />
      <g className="stroke-marka-niebieski">
        <path d="M380 120c-34 0-60 26-60 58 0 42 60 104 60 104s60-62 60-104c0-32-26-58-60-58Z" {...LINIA} />
        <circle cx="380" cy="178" r="20" {...LINIA} />
        <circle cx="380" cy="300" r="26" {...LINIA} opacity="0.7" />
        <circle cx="380" cy="300" r="52" {...LINIA} opacity="0.4" />
        <circle cx="380" cy="300" r="82" {...LINIA} opacity="0.2" />
      </g>
      <rect x="70" y="330" width="250" height="120" rx="10" {...LINIA} />
      <path d="M92 360h120M92 382h170" {...LINIA} />
      {[0, 1, 2, 3, 4].map((numer) => <Gwiazdka key={numer} x={104 + numer * 26} y={420} />)}
      <rect x="440" y="360" width="130" height="90" rx="10" {...LINIA} />
      <path d="M462 386h86M462 408h60M462 428h40" {...LINIA} />
    </>
  );
}

function Wyniki() {
  return (
    <>
      <rect x="40" y="40" width="560" height="56" rx="28" {...LINIA} />
      <circle cx="82" cy="68" r="12" {...LINIA} />
      <path d="M91 77l12 12M130 68h200" {...LINIA} />
      {[0, 1, 2].map((numer) => {
        const y = 132 + numer * 118;
        const wyrozniony = numer === 0;
        return (
          <g key={numer} className={wyrozniony ? 'stroke-marka-niebieski' : undefined}>
            <rect x="40" y={y} width="400" height="100" rx="10" {...LINIA} />
            <circle cx="476" cy={y + 50} r="22" {...LINIA} />
            <path d={`M${68} ${y + 28}h180M${68} ${y + 52}h300M${68} ${y + 72}h240`} {...LINIA} />
          </g>
        );
      })}
      <path d="M470 190l6-8v22M470 304h12M470 424h12" {...LINIA} className="stroke-marka-niebieski" />
      <g className="stroke-marka-niebieski">
        <path d="M520 480V300M560 480V250M600 480V190" {...LINIA} />
        <path d="M512 270l40-48 36-30 40-40M600 152h-24M600 152v24" {...LINIA} />
      </g>
    </>
  );
}

export function RysunekSeo({ rodzaj = 'mapa', className }: { rodzaj?: 'mapa' | 'wyniki'; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 640 520" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" preserveAspectRatio="xMaxYMid meet" className={`h-full w-full ${className ?? ''}`}>
      {rodzaj === 'mapa' ? <Mapa /> : <Wyniki />}
    </svg>
  );
}
