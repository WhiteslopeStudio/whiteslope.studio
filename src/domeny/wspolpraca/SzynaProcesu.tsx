'use client';

import { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useWidocznosc } from '@/wspolne/hooki/useWidocznosc';
import { Dymek } from '@/wspolne/ui/Dymek';
import { PasLaczacy } from '@/wspolne/ui/PasLaczacy';
import { IkonaKroku, type NazwaIkony } from './ikony/IkonyKrokow';
import { budowanie_wykresu, SZEROKOSC, WYSOKOSC } from './szyna';

const CZAS_RYSOWANIA = 2.4;
const CZAS_PRZELOTU = 8;
const KROPKI = [0, 1, 2];

// Linia procesu jak na wykresie: rysuje sie od lewej, pod nia wchodzi niebieski kolor,
// ktory na dole ma barwe poczatku nastepnej sekcji, a po linii plyna jasne kropki.
export function SzynaProcesu({ hasla, opisy, ikony }: { hasla: string[]; opisy: string[]; ikony: readonly NazwaIkony[] }) {
  const { ref, widoczny } = useWidocznosc<HTMLDivElement>(0.35);
  const bezRuchu = useReducedMotion();
  const klucz = useId();
  const { linia, pole, punkty } = budowanie_wykresu(hasla.length);
  const pokazany = widoczny || bezRuchu;

  return (
    <div ref={ref} className="relative w-full" style={{ aspectRatio: `${SZEROKOSC} / ${WYSOKOSC}` }}>
      {/* staly pas na dole: polaczenie z nastepna sekcja widac takze w trakcie rysowania */}
      <PasLaczacy className="h-[10%]" />
      <svg aria-hidden="true" viewBox={`0 0 ${SZEROKOSC} ${WYSOKOSC}`} className="absolute inset-0 block h-full w-full">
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
              initial={{ width: bezRuchu ? SZEROKOSC : 0 }}
              animate={{ width: pokazany ? SZEROKOSC : 0 }}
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
            style={{ left: `${(punkt.x / SZEROKOSC) * 100}%`, top: `${(punkt.y / WYSOKOSC) * 100}%` }}
          >
            <motion.div
              initial={{ opacity: bezRuchu ? 1 : 0, y: bezRuchu ? 0 : 12 }}
              animate={pokazany ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: bezRuchu ? 0 : (punkt.x / SZEROKOSC) * CZAS_RYSOWANIA, duration: 0.45 }}
            >
              <div
                tabIndex={0}
                aria-describedby={`${klucz}-opis-${numer}`}
                className="group absolute bottom-0 left-0 flex w-[260px] -translate-x-1/2 cursor-help flex-col items-center rounded-[16px] outline-none focus-visible:ring-2 focus-visible:ring-marka-chaber"
              >
                <IkonaKroku
                  nazwa={ikony[numer]}
                  className="h-[clamp(60px,5.2vw,80px)] w-[clamp(60px,5.2vw,80px)] text-zinc-950 transition-colors duration-300 [--ik-tlo:#fff] group-hover:text-marka-chaber"
                />
                <p className="mt-3 flex items-baseline justify-center gap-2 text-center text-[clamp(17px,1.6vw,26px)] font-medium leading-snug tracking-tight">
                  <span className="tabular-nums text-marka-chaber">{String(numer + 1).padStart(2, '0')}</span>
                  <span className="text-balance text-zinc-950">{hasla[numer]}</span>
                </p>
                <span className="mt-2 h-8 w-px bg-marka-chaber/35" />
                <Dymek
                  id={`${klucz}-opis-${numer}`}
                  uklad="akapit"
                  polozenie={numer === 0 ? 'nadOdLewej' : numer === punkty.length - 1 ? 'nadOdPrawej' : 'nadSrodkiem'}
                >
                  {opisy[numer]}
                </Dymek>
              </div>
              <span className="absolute left-0 top-0 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-marka-chaber bg-white" />
            </motion.div>
          </li>
        ))}
      </ol>
    </div>
  );
}
