'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { PARTNERZY } from '@/components/sections/PasekWspolpracy';
import { useRozmiar } from '@/wspolne/hooki/useRozmiar';
import { useWidocznosc } from '@/wspolne/hooki/useWidocznosc';
import { useTresciOpinii } from '@/domeny/opinie/tresci';
import './radar.css';

// Polozenie w pionie jako czesc wysokosci panelu: loga partnerow w rzedzie na gorze, logo studia pod nimi.
const WYSOKOSC_STUDIA = 0.8;
const WYSOKOSC_PARTNEROW = 0.34;
// Odstep linii od logo (w pikselach), zeby ich nie dotykala.
const ODSTEP_NAD_STUDIEM = 36;
const ODSTEP_POD_PARTNEREM = 46;
// Srednice miekkich lukow w tle (w pikselach).
const SREDNICE_LUKOW = [1500, 1080, 700, 380];

function budowanie_linii(od: { x: number; y: number }, dokad: { x: number; y: number }) {
  // Linia pod katem prostym: w gore do polowy, w bok nad logo i znowu w gore.
  const polowa = (od.y + dokad.y) / 2;
  return `M ${od.x} ${od.y} V ${polowa} H ${dokad.x} V ${dokad.y}`;
}

// Logo Whiteslope Studio na dole (bez ramki), od niego linie z impulsem do logo firm i osob.
// "bezPanelu": radar lezy wprost na tle strony, wiec luki i siatka rozplywaja sie, zanim dojda do krawedzi.
export function RadarPartnerow({ bezPanelu = false }: { bezPanelu?: boolean }) {
  const tresci = useTresciOpinii();
  const { ref, widoczny } = useWidocznosc<HTMLDivElement>(0.4);
  const pole = useRef<HTMLDivElement>(null);
  const { szerokosc, wysokosc } = useRozmiar(pole, { szerokosc: 1500, wysokosc: 480 });
  const studio = { x: szerokosc / 2, y: wysokosc * WYSOKOSC_STUDIA };
  const punkty = PARTNERZY.map((_, numer) => ({
    x: szerokosc * (0.04 + (0.92 * (numer + 0.5)) / PARTNERZY.length),
    y: wysokosc * WYSOKOSC_PARTNEROW,
  }));

  return (
    <div ref={ref} className="h-full">
      <div ref={pole} className="relative h-full w-full overflow-hidden">
        <h3 className="sr-only">{tresci.partnerzy}</h3>

        <div aria-hidden="true" className={`absolute inset-0 ${bezPanelu ? 'radar-wtopione' : ''}`}>
          {SREDNICE_LUKOW.map((srednica) => (
            <div key={srednica} className="radar-luk absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ top: studio.y, width: srednica, height: srednica }} />
          ))}
          <div className="radar-siatka absolute inset-0" />
        </div>

        <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox={`0 0 ${szerokosc} ${wysokosc}`}>
          {punkty.map((punkt, numer) => {
            const linia = budowanie_linii(
              { x: studio.x, y: studio.y - ODSTEP_NAD_STUDIEM },
              { x: punkt.x, y: punkt.y + ODSTEP_POD_PARTNEREM },
            );
            return (
              <g key={PARTNERZY[numer].nazwa} fill="none">
                <path d={linia} className="stroke-zinc-300" strokeWidth={1} />
                <path d={linia} strokeDasharray="28 4000" strokeWidth={1.75} className="radar-impuls stroke-zinc-600" />
              </g>
            );
          })}
        </svg>

        {PARTNERZY.map((partner, numer) => (
          <div
            key={partner.nazwa}
            className="absolute flex h-[72px] w-[clamp(92px,10vw,170px)] -translate-x-1/2 -translate-y-1/2 items-center justify-center"
            style={{ left: punkty[numer].x, top: punkty[numer].y, opacity: widoczny ? 1 : 0, transition: `opacity 0.6s ease-out ${150 + numer * 90}ms` }}
          >
            <Image
              src={partner.adres}
              alt={`Logo ${partner.nazwa}`}
              width={partner.szerokosc}
              height={partner.wysokosc}
              sizes="170px"
              className={`${partner.duze || partner.wysokosc > partner.szerokosc ? 'max-h-[70px]' : 'max-h-[40px]'} h-auto w-auto max-w-full object-contain ${partner.bialeNaPrzezroczystym ? 'brightness-0' : ''}`}
            />
          </div>
        ))}

        <div className="absolute left-1/2 w-[clamp(230px,21vw,340px)] -translate-x-1/2 -translate-y-1/2" style={{ top: studio.y }}>
          <Image src="/_resources/logoWhiteSlope.webp" alt="Whiteslope Studio" width={916} height={117} sizes="340px" className="h-auto w-full brightness-0" />
        </div>
      </div>
    </div>
  );
}
