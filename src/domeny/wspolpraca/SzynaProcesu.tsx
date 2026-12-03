'use client';

import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useRozmiar } from '@/wspolne/hooki/useRozmiar';
import { useWidocznosc } from '@/wspolne/hooki/useWidocznosc';
import { Dymek } from '@/wspolne/ui/Dymek';
import { PasLaczacy } from '@/wspolne/ui/PasLaczacy';
import { budowanie_wykresu, SZEROKOSC, WYSOKOSC } from './szyna';

const CZAS_RYSOWANIA = 2.4;
const CZAS_PRZELOTU = 8;
const KROPKI = [0, 1, 2];

// Linia procesu jak na wykresie: rysuje sie od lewej, pod nia wchodzi niebieski kolor,
// ktory na dole ma barwe poczatku nastepnej sekcji, a po linii plyna jasne kropki.
export function SzynaProcesu({ hasla, opisy }: { hasla: string[]; opisy: string[] }) {
  const { ref, widoczny } = useWidocznosc<HTMLDivElement>(0.35);
  const bezRuchu = useReducedMotion();
  const klucz = useId();
  const rozmiar = useRozmiar(ref, { szerokosc: SZEROKOSC, wysokosc: WYSOKOSC });
  const { linia, pole, punkty, szerokosc } = budowanie_wykresu(hasla.length, rozmiar);
  const pokazany = widoczny || bezRuchu;

  return (
    <div ref={ref} className="relative h-[clamp(380px,36vw,540px)] w-full">
      {/* staly pas na dole: polaczenie z nastepna sekcja widac takze w trakcie rysowania */}
      <PasLaczacy className="h-[10%]" />
      {/* Cien za wykresem: osobna nieruchoma warstwa w kolorze tla, zeby plynace kropki nie przeliczaly rozmycia */}
      <svg aria-hidden="true" viewBox={`0 0 ${szerokosc} ${WYSOKOSC}`} preserveAspectRatio="none" className="absolute inset-0 block h-full w-full [filter:drop-shadow(0_-4px_10px_rgb(0_0_0/0.10))_drop-shadow(0_-22px_34px_rgb(0_0_0/0.16))]">
        <g clipPath={`url(#${klucz}-odslona)`}>
          <path d={pole} className="fill-marka-popiel" />
        </g>
      </svg>
      <svg aria-hidden="true" viewBox={`0 0 ${szerokosc} ${WYSOKOSC}`} preserveAspectRatio="none" className="absolute inset-0 block h-full w-full">
        <defs>
          <linearGradient id={`${klucz}-pole`} gradientUnits="userSpaceOnUse" x1="0" y1="150" x2="0" y2={WYSOKOSC}>
            <stop offset="0" stopColor="var(--color-marka-mgielka)" stopOpacity="0.15" />
            <stop offset="1" stopColor="var(--color-marka-mgielka)" />
          </linearGradient>
          <clipPath id={`${klucz}-odslona`}>
            <motion.rect
              x="0"
              y="0"
              height={WYSOKOSC}
              initial={{ width: bezRuchu ? szerokosc : 0 }}
              animate={{ width: pokazany ? szerokosc : 0 }}
              transition={{ duration: CZAS_RYSOWANIA, ease: 'linear' }}
            />
          </clipPath>
        </defs>

        <g clipPath={`url(#${klucz}-odslona)`}>
          <path d={pole} fill={`url(#${klucz}-pole)`} />
          <path d={linia} fill="none" strokeWidth="2.5" className="stroke-marka-chaber" />
        </g>

        {widoczny && !bezRuchu && KROPKI.map((numer) => {
          const start = CZAS_RYSOWANIA + (numer * CZAS_PRZELOTU) / KROPKI.length;
          return (
            <g key={numer} opacity="0">
              <circle r="11" className="fill-marka-chaber" opacity="0.18" />
              <circle r="4" className="fill-marka-chaber" />
              <animateMotion path={linia} dur={`${CZAS_PRZELOTU}s`} begin="indefinite" repeatCount="indefinite"
                ref={(ruch: SVGAnimationElement | null) => ruch?.beginElementAt(start)} />
              <set attributeName="opacity" to="1" begin="indefinite"
                ref={(pokazanie: SVGAnimationElement | null) => pokazanie?.beginElementAt(start)} />
            </g>
          );
        })}
      </svg>

      <ol className="absolute inset-0">
        {punkty.map((punkt, numer) => (
          <li
            key={hasla[numer]}
            className="absolute h-0 w-0 hover:z-20 focus-within:z-20"
            style={{ left: `${(punkt.x / szerokosc) * 100}%`, top: `${(punkt.y / WYSOKOSC) * 100}%` }}
          >
            <motion.div
              initial={{ opacity: bezRuchu ? 1 : 0, y: bezRuchu ? 0 : 12 }}
              animate={pokazany ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: bezRuchu ? 0 : (punkt.x / szerokosc) * CZAS_RYSOWANIA, duration: 0.45 }}
            >
              <div className="absolute bottom-0 left-0 z-10 flex w-[260px] -translate-x-1/2 flex-col items-center">
                <div
                  tabIndex={0}
                  aria-describedby={`${klucz}-opis-${numer}`}
                  className="group relative cursor-help rounded-full outline-none focus-visible:ring-2 focus-visible:ring-marka-czern"
                >
                  {/* Mala, waska pigulka (mniejsza niz przyciski): numer i haslo, opis wysuwa sie pod nia */}
                  <p className="flex w-max max-w-[clamp(120px,12vw,220px)] items-center gap-1.5 rounded-full bg-zinc-950 px-3 py-1 text-[12px] font-medium leading-snug text-white transition-transform duration-300 group-hover:-translate-y-0.5 xl:text-[13px]">
                    <span className="tabular-nums text-white/55">{String(numer + 1).padStart(2, '0')}</span>
                    <span className="text-balance">{hasla[numer]}</span>
                  </p>
                  {/* Maly trojkat pod pigulka wskazuje punkt na linii */}
                  <span aria-hidden="true" className="absolute left-1/2 top-full -mt-px h-0 w-0 -translate-x-1/2 border-x-[6px] border-t-[8px] border-x-transparent border-t-zinc-950 transition-transform duration-300 group-hover:-translate-y-0.5" />
                  <Dymek
                    id={`${klucz}-opis-${numer}`}
                    uklad="akapit"
                    polozenie={numer === 0 ? 'podOdLewej' : numer === punkty.length - 1 ? 'podOdPrawej' : 'podSrodkiem'}
                  >
                    {opisy[numer]}
                  </Dymek>
                </div>
                <span className="h-5" />
              </div>
              <span className="absolute left-0 top-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-marka-chaber bg-white" />
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );
}
