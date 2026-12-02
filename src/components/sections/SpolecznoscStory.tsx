'use client';

import Image from 'next/image';
import { ArrowRight, Facebook, Instagram, Youtube } from 'lucide-react';
import { useWidocznosc } from './Reviews';

const LINK_INSTAGRAM = 'https://www.instagram.com/whiteslopestudio/';
const LINK_FACEBOOK = 'https://www.facebook.com/profile.php?id=61583927894860&locale=pl_PL';
const LINK_YOUTUBE = 'https://www.youtube.com/@WhiteslopeStudio';
const MINIATURA_FILMU = 'https://img.youtube.com/vi/_4TJyWuqkUk/maxresdefault.jpg';

// Trzy kanały, w których pokazujemy, jak pracujemy.
const ROZDZIALY = [
  {
    nazwa: 'Instagram',
    haslo: 'Kulisy i realizacje',
    opis: 'Tu pokazujemy projekty, zanim trafią do portfolio: od pierwszych szkiców po gotowe strony i materiały wideo.',
    link: LINK_INSTAGRAM,
    ikona: Instagram,
    etykieta: '@whiteslopestudio',
    miniatura: '/_resources/social/tloInstagram.webp' as string | null,
  },
  {
    nazwa: 'YouTube',
    haslo: 'Filmy o tym, jak pracujemy',
    opis: 'Dłuższe formy: jak powstaje strona, jak pozyskiwać klientów w sieci i co dzieje się za kulisami współpracy.',
    link: LINK_YOUTUBE,
    ikona: Youtube,
    etykieta: 'Whiteslope Studio',
    miniatura: MINIATURA_FILMU as string | null,
  },
  {
    nazwa: 'Facebook',
    haslo: 'Z nami na bieżąco',
    opis: 'Aktualności, nowe wdrożenia i krótkie podsumowania tego, co udało się zrobić razem z klientami.',
    link: LINK_FACEBOOK,
    ikona: Facebook,
    etykieta: 'Whiteslope Studio',
    miniatura: '/_resources/social/tloFacebook.webp' as string | null,
  },
];

// Pojedynczy rozdział: karta wjeżdża przy przewijaniu, z opóźnieniem zależnym od kolejności
function Rozdzial({ rozdzial, indeks }: { rozdzial: (typeof ROZDZIALY)[number]; indeks: number }) {
  const { ref, widoczny } = useWidocznosc<HTMLAnchorElement>(0.3);
  const Ikona = rozdzial.ikona;

  return (
    <a
      ref={ref}
      href={rozdzial.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex min-h-[440px] cursor-pointer flex-col justify-between overflow-hidden rounded-[6px] bg-zinc-950 p-9 text-white ring-1 ring-zinc-900"
      style={{
        opacity: widoczny ? 1 : 0,
        transform: widoczny ? 'translateY(0)' : 'translateY(36px)',
        transition: `opacity 0.8s ease-out ${indeks * 150}ms, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${indeks * 150}ms`,
      }}
    >
      {rozdzial.miniatura && (
        <Image
          src={rozdzial.miniatura}
          alt=""
          fill
          sizes="33vw"
          className="object-cover opacity-80 transition-opacity duration-500 group-hover:opacity-100"
        />
      )}
      {/* Przyciemnienie dołu karty, żeby tekst był czytelny na zdjęciach w tle */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

      <div className="relative z-10 flex items-center gap-3">
        <Ikona className="h-7 w-7" />
        <div className="flex flex-col">
          <span className="text-[16px] font-semibold leading-tight">{rozdzial.nazwa}</span>
          <span className="text-[13px] text-white/55">{rozdzial.etykieta}</span>
        </div>
      </div>

      <div className="relative z-10">
        <h3 className="hero-mobile-h1 mb-3 text-[28px] leading-[1.15] tracking-tight">{rozdzial.haslo}</h3>
        <p className="mb-6 max-w-[360px] text-[15px] leading-relaxed text-white/65">{rozdzial.opis}</p>
        <span className="inline-flex items-center gap-2 text-[15px] font-medium text-white">
          Zobacz profil
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  );
}

// Sekcja "Nasza historia w sieci": opowieść o tym, jak budujemy markę na trzech kanałach.
// Działa bez API Instagrama, więc nie znika, gdy wygaśnie token.
export default function SpolecznoscStory() {
  return (
    <section className="relative w-full bg-white py-24">
      <div className="mx-auto w-full max-w-[1640px] px-12">
        <div className="mb-12">
          <p className="mb-3 text-[18px] font-medium text-zinc-600">Śledź nas w social mediach</p>
          <h2 className="hero-mobile-h1 max-w-[900px] text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-zinc-950 text-balance">
            Od kulis, przez filmy, po bieżące realizacje: śledź nas tam, gdzie pokazujemy, jak pracujemy
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-5">
          {ROZDZIALY.map((rozdzial, indeks) => (
            <Rozdzial key={rozdzial.nazwa} rozdzial={rozdzial} indeks={indeks} />
          ))}
        </div>
      </div>
    </section>
  );
}
