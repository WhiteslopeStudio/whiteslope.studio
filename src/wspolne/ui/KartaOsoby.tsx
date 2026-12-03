'use client';

import Image from 'next/image';
import { Phone } from 'lucide-react';
import { useWidocznosc } from '@/wspolne/hooki/useWidocznosc';
import { PrzyciemnienieZdjecia } from './PrzyciemnienieZdjecia';

// Karta czlonka zespolu w stylu kart ze zdjeciem: gradient, a na dole imie, rola i telefon.
export function KartaOsoby({
  indeks, imie, rola, zdjecie, pozycja, telefon,
}: {
  indeks: number;
  imie: string;
  rola: string;
  zdjecie: string;
  pozycja: string;
  telefon: string;
}) {
  const { ref, widoczny } = useWidocznosc<HTMLDivElement>(0.3);

  return (
    <div
      ref={ref}
      className="relative h-full min-h-[420px] w-full overflow-hidden rounded-[6px] bg-zinc-950 ring-1 ring-zinc-900"
      style={{
        opacity: widoczny ? 1 : 0,
        transform: widoczny ? 'translateY(0)' : 'translateY(36px)',
        transition: `opacity 0.8s ease-out ${indeks * 150}ms, transform 0.8s cubic-bezier(0.22,1,0.36,1) ${indeks * 150}ms`,
      }}
    >
      <Image
        src={zdjecie}
        alt={`${imie} z Whiteslope Studio`}
        fill
        sizes="(min-width: 1024px) 20vw, 50vw"
        className="object-cover"
        style={{ objectPosition: pozycja }}
      />
      <PrzyciemnienieZdjecia />
      <span className="absolute inset-x-0 bottom-0 block p-5 text-white">
        <span className="block text-[24px] font-medium leading-tight tracking-tight">{imie}</span>
        <span className="block text-[14px] text-white/70">{rola}</span>
        <a
          href={`tel:${telefon.replace(/\s/g, '')}`}
          className="mt-4 inline-flex items-center gap-2 text-[15px] font-medium underline-offset-4 hover:underline focus-visible:underline focus-visible:outline-none"
        >
          <Phone aria-hidden="true" className="h-4 w-4" />
          {telefon}
        </a>
      </span>
    </div>
  );
}
