// Geometria linii procesu: gladka linia, ktora faluje i idzie w gore. Wysokosc ukladu to zawsze 600,
// a szerokosc zalezy od proporcji miejsca na ekranie. Punkty sa opisane dla szerokosci 1600.
export const SZEROKOSC = 1600;
// Na szerszych ekranach punkty zostaja w szerokosci tresci strony, a do krawedzi dochodzi sama linia.
const SZEROKOSC_TRESCI_PX = 1640;
export const WYSOKOSC = 600;

type Punkt = { x: number; y: number };

const PUNKTY: Record<number, Punkt[]> = {
  5: [{ x: 170, y: 490 }, { x: 485, y: 415 }, { x: 800, y: 435 }, { x: 1115, y: 310 }, { x: 1430, y: 210 }],
  6: [{ x: 145, y: 495 }, { x: 407, y: 425 }, { x: 669, y: 445 }, { x: 931, y: 340 }, { x: 1193, y: 325 }, { x: 1455, y: 205 }],
};
const POCZATEK: Punkt = { x: 0, y: 540 };
const KONIEC_Y = 155;

// Krzywa Catmulla-Roma zamieniona na krzywe Beziera: przechodzi gladko przez kazdy punkt.
function budowanie_gladkiej_sciezki(wezly: Punkt[]) {
  return wezly.slice(1).reduce((sciezka, cel, numer) => {
    const start = wezly[numer];
    const przed = wezly[numer - 1] ?? start;
    const po = wezly[numer + 2] ?? cel;
    const pierwszy = `${start.x + (cel.x - przed.x) / 6} ${start.y + (cel.y - przed.y) / 6}`;
    const drugi = `${cel.x - (po.x - start.x) / 6} ${cel.y - (po.y - start.y) / 6}`;
    return `${sciezka} C ${pierwszy}, ${drugi}, ${cel.x} ${cel.y}`;
  }, `M ${wezly[0].x} ${wezly[0].y}`);
}

export function budowanie_wykresu(liczba: number, rozmiar: { szerokosc: number; wysokosc: number }) {
  const jednostki = WYSOKOSC / rozmiar.wysokosc;
  const szerokosc = rozmiar.szerokosc * jednostki;
  const tresc = Math.min(rozmiar.szerokosc, SZEROKOSC_TRESCI_PX) * jednostki;
  const punkty = PUNKTY[liczba].map(({ x, y }) => ({ x: (szerokosc - tresc) / 2 + (x / SZEROKOSC) * tresc, y }));
  const linia = budowanie_gladkiej_sciezki([POCZATEK, ...punkty, { x: szerokosc, y: KONIEC_Y }]);
  return { linia, pole: `${linia} V ${WYSOKOSC} H 0 Z`, punkty, szerokosc };
}
