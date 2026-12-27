'use client';

import Image from 'next/image';
import { BLOG_POSTS } from '@/lib/data';
import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import { ZnakStrzalki } from '@/wspolne/ui/ZnakStrzalki';

const WPISY = BLOG_POSTS.filter((wpis) => wpis.opublikowany);

// Lista opublikowanych wpisów bloga; każdy ma własny adres /blog-o-rozwoju-firmy-w-sieci/<slug>.
// Cała karta jest odnośnikiem: po najechaniu cała karta (razem ze zdjęciem) lekko się powiększa, a tytuł i strzałka zmieniają kolor.
export function ListaWpisowBloga() {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {WPISY.map((wpis) => (
        <li key={wpis.id}>
          <LinkJezykowy
            href={`/blog-o-rozwoju-firmy-w-sieci/${wpis.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-panel bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)] ring-1 ring-zinc-200 transition-all duration-300 ease-out hover:scale-[1.03] hover:shadow-[0_18px_40px_rgba(0,0,0,0.14)] hover:ring-zinc-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-marka-niebieski"
          >
            <span className="relative block aspect-[16/9] overflow-hidden bg-zinc-200">
              <Image
                src={wpis.image}
                alt={wpis.title}
                fill
                sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </span>
            <span className="flex flex-1 flex-col gap-3 p-6">
              <span className="text-[13px] text-zinc-500">
                {wpis.category} - {wpis.readTime}
              </span>
              <h3 className="hero-mobile-h1 text-[26px] font-bold leading-[1.15] tracking-tight transition-colors md:text-[28px] duration-300 group-hover:text-marka-niebieski">{wpis.title}</h3>
              <span className="block flex-1 text-[15px] leading-relaxed text-zinc-600">{wpis.excerpt}</span>
              <span className="mt-1 flex items-center justify-between text-[13px] text-zinc-500">
                <span>{wpis.author}</span>
                <ZnakStrzalki className="h-5 w-5 text-zinc-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-marka-niebieski" />
              </span>
            </span>
          </LinkJezykowy>
        </li>
      ))}
    </ul>
  );
}
