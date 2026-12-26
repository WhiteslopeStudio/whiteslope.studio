'use client';

import Image from 'next/image';
import { BLOG_POSTS } from '@/lib/data';
import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { Karta } from '@/wspolne/ui/Karta';
import { Przycisk } from '@/wspolne/ui/Przycisk';
import { useTresciAktualnosci } from './tresci';

const WPISY = BLOG_POSTS.filter((wpis) => wpis.opublikowany);

// Lista opublikowanych wpisów bloga; każdy ma własny adres /blog/<slug>.
export function ListaWpisowBloga() {
  const t = useTresciAktualnosci();
  return (
    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
      {WPISY.map((wpis) => (
        <li key={wpis.id}>
          <Karta tlo="wyniesione" className="flex h-full flex-col gap-4" odstep="zwykly">
            <LinkJezykowy href={`/blog/${wpis.slug}`} className="relative block aspect-[16/9] overflow-hidden rounded-karta bg-zinc-200">
              <Image src={wpis.image} alt={wpis.title} fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
            </LinkJezykowy>
            <p className="text-[13px] text-zinc-500">
              {wpis.category} - {wpis.readTime}
            </p>
            <h3 className="hero-mobile-h1 text-[20px] leading-tight">{wpis.title}</h3>
            <p className="flex-1 text-[15px] leading-relaxed text-zinc-600">{wpis.excerpt}</p>
            <div>
              <Przycisk href={`/blog/${wpis.slug}`} kolor="czarny" wariant="obrys" rozmiar="maly" strzalka>
                {t.czytajWpis}
              </Przycisk>
            </div>
          </Karta>
        </li>
      ))}
    </ul>
  );
}
