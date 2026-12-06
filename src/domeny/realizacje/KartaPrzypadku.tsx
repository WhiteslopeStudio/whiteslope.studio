'use client';

import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { MediaPrzypadku } from './MediaPrzypadku';
import type { Przypadek } from './przypadki';
import { useTresciRealizacji } from './tresci';

// Karta listy case studies: kadr, pod nim tytul i "Pelny projekt" ze strzalka (jak na liscie wzorcowej).
export function KartaPrzypadku({ przypadek }: { przypadek: Przypadek }) {
  const { przypadki } = useTresciRealizacji();
  const projekt = przypadki.projekty[przypadek.slug];

  return (
    <LinkJezykowy href={`/projects/${przypadek.slug}`} className="group block">
      <span className="relative block aspect-[4/3] overflow-hidden rounded-karta bg-marka-grafit">
        <MediaPrzypadku media={przypadek.media} tytul={projekt.nazwa} tryb="karta" />
      </span>
      <span className="mt-4 flex items-start justify-between gap-4">
        <span className="flex flex-col gap-1">
          <span className="text-[18px] font-medium leading-tight">{projekt.nazwa}</span>
          <span className="text-[13px] opacity-55">{projekt.rodzaj}</span>
        </span>
        <span className="flex shrink-0 items-center gap-1.5 pt-1 text-[12px] font-medium uppercase tracking-wide opacity-70 transition-opacity group-hover:opacity-100">
          {przypadki.karta.pelnyProjekt}
          <svg viewBox="0 0 16 16" className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M4 12L12 4M5.5 4H12v6.5" />
          </svg>
        </span>
      </span>
    </LinkJezykowy>
  );
}
