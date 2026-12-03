'use client';

import { useLiczenieDo } from '@/wspolne/hooki/useLiczenieDo';
import { useWidocznosc } from '@/wspolne/hooki/useWidocznosc';
import { TekstPoSlowach } from '@/wspolne/ui/TekstPoSlowach';
import { useEffect, useRef, useState } from 'react';
import { Star, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { ZnaczekFirmy } from '@/domeny/opinie/ZnaczekFirmy';
import { useTresciOpinii } from '@/domeny/opinie/tresci';
import { PARTNERZY } from './PasekWspolpracy';
import { RadarPartnerow } from '@/domeny/partnerzy/RadarPartnerow';

// Wizytówka Google Whiteslope Studio
const LINK_WIZYTOWKA_GOOGLE = 'https://maps.app.goo.gl/ijbMhGdJGPKJ2xMZA';

// Kolorowe logo Google jako czysty SVG (brak takiej ikony w lucide-react)
const IkonaGoogle = ({ rozmiar = 'w-4 h-4' }: { rozmiar?: string }) => (
  <svg viewBox="0 0 48 48" className={`${rozmiar} shrink-0`} aria-hidden>
    <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
    <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
    <path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z" />
    <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
  </svg>
);

type Review = {
  id: number;
  name: string;
  company: string;
  text: string;
  link: string;
  avatarUrl?: string;
  projectImage?: string;
  // Logo zamiast zrzutu strony - wpisujemy je w kadr (object-contain na białym tle)
  obrazekToLogo?: boolean;
  // Nazwa z listy PARTNERZY: logo pokazywane w rogu zdjecia
  logoFirmy?: string;
  zGoogle?: boolean;
  // Kolory karty: tło, tekst, tekst przygaszony i kolor linku
  motyw: { tlo: string; tekst: string; przygaszony: string; przycisk: string; obwodka?: string };
};

// Stonowana paleta: jasne szarości kart na białym tle sekcji.
// Niebieski marki pojawia się tylko jako akcent (linki, przyciski).
const REVIEWS: Review[] = [
  {
    id: 0,
    name: 'Dariusz Kuciel',
    company: 'Lokalny przewodnik w Google',
    text: 'Dobre podejście do klienta. Szybko, sprawnie, elastycznie. Warto sprawdzić. Będę korzystał regularnie z usług.',
    link: LINK_WIZYTOWKA_GOOGLE,
    projectImage: '/_resources/logos/jawa_owal.webp',
    obrazekToLogo: true,
    zGoogle: true,
    motyw: { tlo: '#f4f4f5', tekst: '#141414', przygaszony: 'rgba(20,20,20,0.62)', przycisk: '#3561ff' },
  },
  {
    id: 1,
    name: 'Sławek Wiesławski',
    company: 'Wiesławski Studio',
    text: 'Pierwsze zapytania od klientów pojawiły się bardzo szybko po starcie strony. Dobry i bezproblemowy kontakt.',
    link: 'https://www.wieslawski.studio',
    avatarUrl: '/_resources/reviews/slawekWieslawski.webp',
    projectImage: '/_resources/stronyInternetowe/WieslawskiStudio.webp',
    logoFirmy: 'Wiesławski Studio',
    motyw: { tlo: '#e9e9ec', tekst: '#141414', przygaszony: 'rgba(20,20,20,0.62)', przycisk: '#3561ff' },
  },
  {
    id: 2,
    name: 'Damian Bogdanowicz',
    company: 'Filmy i fotografia',
    text: 'Zupełnie inna jakość. Strona jest estetyczna. Jestem pod wrażeniem!',
    link: 'https://damian-bogdanowicz-site.vercel.app/',
    avatarUrl: '/_resources/reviews/damianBogdanowicz.webp',
    projectImage: '/_resources/stronyInternetowe/DamianBogdanowicz.webp',
    logoFirmy: 'Damian Bogdanowicz',
    motyw: { tlo: '#dedee3', tekst: '#141414', przygaszony: 'rgba(20,20,20,0.62)', przycisk: '#3561ff' },
  },
  {
    id: 3,
    name: 'Easylesson.app',
    company: 'Produkt SaaS',
    text: 'Whiteslope pomogło nam stworzyć produkt SaaS dla korepetytorów. Włożyli w to ogrom pracy: strona, dashboard i interaktywna tablica. Wszystko działa świetnie, na pewno wrócimy!',
    link: 'https://www.easylesson.app',
    avatarUrl: '/_resources/reviews/easylesson.webp',
    projectImage: '/_resources/stronyInternetowe/Easylesson.webp',
    logoFirmy: 'Easylesson',
    motyw: { tlo: '#d2d2d8', tekst: '#141414', przygaszony: 'rgba(20,20,20,0.62)', przycisk: '#3561ff' },
  },
];

// Odległość przyklejenia kart od góry okna (pod nagłówkiem strony) i przesunięcie kolejnych
// kart: dzięki niemu karty układają się w stos, a spod nowej wystaje krawędź poprzedniej.
const PRZYKLEJENIE_GORA_PX = 110;
const PRZESUNIECIE_KARTY_PX = 18;

export { useWidocznosc };

// Gwiazdki zapalają się po kolei
const GwiazdkiPieciu = ({
  rozmiar,
  start,
  naCalaSzerokosc = false,
}: {
  rozmiar: string;
  start: boolean;
  naCalaSzerokosc?: boolean;
}) => (
  <div className={naCalaSzerokosc ? 'flex w-full items-center justify-between' : 'flex items-center gap-1'}>
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`${rozmiar} fill-yellow-400 text-yellow-400`}
        style={{
          opacity: start ? 1 : 0,
          transform: start ? 'scale(1)' : 'scale(0.92)',
          transition: `opacity 0.6s ease-out ${300 + i * 90}ms, transform 0.6s ease-out ${300 + i * 90}ms`,
        }}
      />
    ))}
  </div>
);

// Pierwszy slajd stosu: wielka ocena, która liczy się od zera do 5.0
function SlajdOcena() {
  const tresci = useTresciOpinii();
  const { ref, widoczny } = useWidocznosc<HTMLDivElement>(0.5);
  const ocena = useLiczenieDo(5, widoczny);

  return (
    <div ref={ref} className="grid h-full grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-center p-12">
      <div className="flex flex-col items-center text-center">
        <p
          className="hero-mobile-h1 leading-none tracking-tight"
          style={{ fontSize: 'clamp(120px, 13vw, 200px)' }}
        >
          {ocena.toFixed(1)}
        </p>
        <div className="mt-4">
          <GwiazdkiPieciu rozmiar="h-10 w-10" start={widoczny} />
        </div>
      </div>

      <div className="flex h-full flex-col items-start justify-center border-l border-zinc-200 pl-16">
        <p className="mb-4 text-[19px] font-medium text-marka-chaber">{tresci.oceniaja}</p>
        <p
          className="hero-mobile-h1 mb-9 max-w-[640px] text-[clamp(26px,2.4vw,38px)] leading-[1.25] tracking-tight text-balance"
          style={{
            opacity: widoczny ? 1 : 0,
            transform: widoczny ? 'translateY(0)' : 'translateY(18px)',
            transition: 'opacity 0.7s ease-out 900ms, transform 0.7s ease-out 900ms',
          }}
        >
          {tresci.opis}
        </p>
        <a
          href={LINK_WIZYTOWKA_GOOGLE}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-zinc-950 px-7 py-3.5 text-[16px] font-medium text-white transition-transform hover:scale-[1.03] active:scale-95"
        >
          <IkonaGoogle />
          {tresci.wszystkie}
        </a>
      </div>
    </div>
  );
}

// Kolejny slajd stosu: duży cytat odsłaniany słowo po słowie i zdjęcie realizacji, które wjeżdża z boku
function SlajdOpinii({ review, numer, razem }: { review: Review; numer: number; razem: number }) {
  const tresci = useTresciOpinii();
  const firma = (tresci.firmy as Record<string, string>)[review.company] ?? review.company;
  const { ref, widoczny } = useWidocznosc<HTMLDivElement>(0.5);

  return (
    <div
      ref={ref}
      className="grid h-full grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] grid-rows-1 items-center gap-12 p-12"
    >
      <div className="flex h-full flex-col justify-between">
        <div className="flex items-center gap-3">
          {review.zGoogle && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[12px] font-medium text-zinc-950">
              <IkonaGoogle rozmiar="h-3.5 w-3.5" />
              {tresci.zGoogle}
            </span>
          )}
          <span className="ml-auto text-[14px] font-medium" style={{ color: review.motyw.przygaszony }}>
            {numer} / {razem}
          </span>
        </div>

        <p className="hero-mobile-h1 my-6 text-[clamp(26px,2.5vw,38px)] leading-[1.25] tracking-tight">
          &bdquo;<TekstPoSlowach tekst={review.text} start={widoczny} />&rdquo;
        </p>

        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            {review.avatarUrl ? (
              <Image
                src={review.avatarUrl}
                alt={review.name}
                width={72}
                height={72}
                className="h-[72px] w-[72px] shrink-0 rounded-full object-cover"
              />
            ) : (
              <span className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full bg-white text-[26px] font-semibold text-zinc-950">
                {review.name.charAt(0)}
              </span>
            )}
            <div className="flex min-w-0 flex-col">
              <span className="mb-1.5">
                <GwiazdkiPieciu rozmiar="h-[18px] w-[18px]" start={widoczny} />
              </span>
              <span className="truncate text-[18px] font-semibold leading-tight">{review.name}</span>
              <span className="truncate text-[15px]" style={{ color: review.motyw.przygaszony }}>
                {firma}
              </span>
            </div>
          </div>

          <Link
            href={review.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex shrink-0 cursor-pointer items-center text-[15px] font-medium"
            style={{ color: review.motyw.przycisk }}
          >
            {review.zGoogle ? tresci.opinia : tresci.realizacja}
            <ArrowRight className="ml-1.5 h-[16px] w-[16px] transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Zdjęcie realizacji wjeżdża z prawej strony, gdy karta jest w widoku */}
      <div
        className={`relative h-full w-full overflow-hidden rounded-[6px] shadow-[0_16px_40px_rgba(0,0,0,0.25)] ${
          review.obrazekToLogo ? 'bg-white' : 'bg-zinc-100'
        }`}
        style={{
          opacity: widoczny ? 1 : 0,
          transform: widoczny ? 'translateX(0) rotate(0deg)' : 'translateX(80px) rotate(3deg)',
          transition: 'opacity 0.9s ease-out 300ms, transform 0.9s cubic-bezier(0.22,1,0.36,1) 300ms',
        }}
      >
        {review.logoFirmy && <ZnaczekFirmy firma={review.logoFirmy} />}
        {review.projectImage && (
          <Image
            src={review.projectImage}
            alt={`Realizacja: ${review.company}`}
            fill
            sizes="(min-width: 1640px) 640px, 40vw"
            className={review.obrazekToLogo ? 'object-contain p-12' : 'object-cover'}
          />
        )}
      </div>
    </div>
  );
}

// Wersja desktopowa jako opowieść na białym tle: najpierw wstęp, a potem karty
// układają się w stos podczas przewijania - najpierw wielka ocena, która się liczy, potem
// kolejne opinie w kolorach działów firmy, z animacją tekstu, gwiazdek i zdjęć.
export default function ReviewsSection() {
  const tresci = useTresciOpinii();

  return (
    <section className="relative w-full bg-white bg-linear-to-b from-marka-mgielka-jasna to-marka-biel bg-[length:100%_760px] bg-no-repeat pb-24 pt-36">
      <div className="mx-auto w-full max-w-[1640px] px-12">
        <div className="mb-10">
          <p className="mb-3 text-[21px] font-medium text-zinc-700">
            {tresci.nadtytul}
          </p>
          <h2 className="hero-mobile-h1 max-w-[760px] text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-zinc-950 text-balance">
            {tresci.tytul}
          </h2>
        </div>

        {/* Stos kart: każda przykleja się pod nagłówkiem, a kolejna zjeżdża na nią od dołu */}
        <div className="relative">
          <div
            className="sticky mb-8 h-[480px] overflow-hidden rounded-[6px] bg-white text-zinc-950 shadow-[0_-8px_30px_rgba(0,0,0,0.10)]"
            style={{ top: PRZYKLEJENIE_GORA_PX }}
          >
            <SlajdOcena />
          </div>

          {REVIEWS.map((review, indeks) => (
            <div
              key={review.id}
              className="sticky mb-8 h-[480px] overflow-hidden rounded-[6px] shadow-[0_-8px_30px_rgba(0,0,0,0.12)]"
              style={{
                top: PRZYKLEJENIE_GORA_PX + (indeks + 1) * PRZESUNIECIE_KARTY_PX,
                backgroundColor: review.motyw.tlo,
                color: review.motyw.tekst,
                border: review.motyw.obwodka,
              }}
            >
              <SlajdOpinii review={review} numer={indeks + 1} razem={REVIEWS.length} />
            </div>
          ))}

          <div
            className="sticky h-[480px] overflow-hidden rounded-[6px] shadow-[0_-8px_30px_rgba(0,0,0,0.12)]"
            style={{
              top: PRZYKLEJENIE_GORA_PX + (REVIEWS.length + 1) * PRZESUNIECIE_KARTY_PX,
              backgroundColor: '#f4f4f5',
              color: '#141414',
            }}
          >
            <RadarPartnerow />
          </div>
        </div>
      </div>
    </section>
  );
}
