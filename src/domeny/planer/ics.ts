import type { Okazja, TerminOkazji } from './okazje';

type Pozycja = { okazja: Okazja; termin: TerminOkazji };
type Opisy = { nazwa: string; opis: string; start: string };

const dwie_cyfry = (liczba: number) => String(liczba).padStart(2, '0');
const data_ics = (data: Date) => `${data.getUTCFullYear()}${dwie_cyfry(data.getUTCMonth() + 1)}${dwie_cyfry(data.getUTCDate())}`;
const nastepny_dzien = (data: Date) => new Date(data.getTime() + 24 * 60 * 60 * 1000);

// Znaki specjalne w polach tekstowych pliku kalendarza (RFC 5545).
const zabezpieczanie_tekstu = (tekst: string) => tekst.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

function budowanie_wydarzenia(uid: string, od: Date, do_wlacznie: Date, tytul: string, opis: string) {
  return [
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${data_ics(new Date())}T000000Z`,
    `DTSTART;VALUE=DATE:${data_ics(od)}`,
    `DTEND;VALUE=DATE:${data_ics(nastepny_dzien(do_wlacznie))}`,
    `SUMMARY:${zabezpieczanie_tekstu(tytul)}`,
    `DESCRIPTION:${zabezpieczanie_tekstu(opis)}`,
    'END:VEVENT',
  ];
}

// Plik kalendarza (.ics) z okazjami: każda okazja i dzień startu przygotowań jako całodzienne wydarzenia.
export function budowanie_kalendarza(pozycje: Pozycja[], rok: number, opisy: Record<string, Opisy>) {
  const linie = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Whiteslope Studio//Planer marketingowy//PL', 'CALSCALE:GREGORIAN'];
  for (const { okazja, termin } of pozycje) {
    const opis = opisy[okazja.id];
    linie.push(...budowanie_wydarzenia(`${okazja.id}-${rok}@whiteslope.studio`, termin.od, termin.do, opis.nazwa, opis.opis));
    linie.push(...budowanie_wydarzenia(`${okazja.id}-${rok}-start@whiteslope.studio`, termin.start, termin.start, `${opis.start}: ${opis.nazwa}`, opis.opis));
  }
  linie.push('END:VCALENDAR');
  return linie.join('\r\n');
}

export function pobieranie_pliku(tresc: string, nazwa: string) {
  const adres = URL.createObjectURL(new Blob([tresc], { type: 'text/calendar;charset=utf-8' }));
  const odnosnik = document.createElement('a');
  odnosnik.href = adres;
  odnosnik.download = nazwa;
  document.body.appendChild(odnosnik);
  odnosnik.click();
  odnosnik.remove();
  URL.revokeObjectURL(adres);
}
