'use client';

import { useState } from 'react';
import { Karta } from '@/wspolne/ui/Karta';
import { formatowanie_daty } from './posty';
import type { FilmYoutube } from './filmy';
import { useTresciAktualnosci } from './tresci';

// Siatka filmów z YouTube: po kliknięciu miniatura zamienia się w odtwarzacz (youtube-nocookie ładuje się dopiero wtedy).
export function ListaFilmowYoutube({ filmy }: { filmy: FilmYoutube[] }) {
  const t = useTresciAktualnosci();
  const [odtwarzany, ustawianie_odtwarzanego] = useState<string | null>(null);

  return (
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {filmy.map((film) => (
        <li key={film.id}>
          <Karta tlo="wyniesione" className="flex h-full flex-col gap-4" odstep="zwykly">
            <div className="relative aspect-video overflow-hidden rounded-karta bg-zinc-900">
              {odtwarzany === film.id ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${film.id}?autoplay=1&rel=0`}
                  title={film.tytul}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => ustawianie_odtwarzanego(film.id)}
                  aria-label={`${t.odtworz}: ${film.tytul}`}
                  className="group absolute inset-0 cursor-pointer"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${film.id}/hqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/30">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-black shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-110">
                      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 translate-x-0.5" fill="currentColor">
                        <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                      </svg>
                    </span>
                  </span>
                </button>
              )}
            </div>
            {film.data && <p className="text-[13px] text-zinc-500">{formatowanie_daty(film.data)}</p>}
            <h3 className="hero-mobile-h1 text-[18px] leading-tight">{film.tytul}</h3>
          </Karta>
        </li>
      ))}
    </ul>
  );
}
