'use client';

import React from 'react';
import Image from 'next/image';
import { LISTA_LOG_KLIENTOW } from '@/wspolne/dane/logaKlientow';

// Lista logotypow jest wspolna: wspolne/dane/logaKlientow.

// "jasny": biale tlo i ciemne logotypy (bialy plik odwracamy filtrem grayscale+invert, zeby zostaly szczegoly logo); domyslnie czarny pas z bialymi logami.
// "ciasny": mniejsze odstepy miedzy logami na telefonie (wiecej logo w kadrze).
// "szare": z "jasny" tlo pasa takie jak sekcja "szare" w Sekcja (bg-zinc-100), zeby pas zlewal sie z sekcja ponizej.
export default function LogoTicker({ jasny = false, szare = false, ciasny = false }: { jasny?: boolean; szare?: boolean; ciasny?: boolean }) {
  const tloJasne = szare ? 'bg-zinc-100' : 'bg-white';
  const odJasne = szare ? 'from-zinc-100' : 'from-white';
  // Duplikujemy tablicę kilka razy, żeby animacja przesuwania była idealnie płynna w nieskończoność
  const logos = [...LISTA_LOG_KLIENTOW, ...LISTA_LOG_KLIENTOW, ...LISTA_LOG_KLIENTOW, ...LISTA_LOG_KLIENTOW];

  return (
    // Zewnętrzna sekcja zapewnia tło na pełną szerokość i linię oddzielającą na dole
    <section className={`relative w-full py-6 md:py-8 flex justify-center ${jasny ? tloJasne : 'bg-black'}`}>
      
      {/* Wstrzyknięty styl dla płynnej animacji przesuwania (marquee) */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          /* Telefon: 13 s, komputer od 768 px: 30 s. Mniejsza liczba = szybciej */
          animation: marquee 13s linear infinite;
        }
        @media (min-width: 768px) {
          .animate-marquee { animation-duration: 30s; }
        }
      `}} />

      {/* WEWNĘTRZNY KONTENER - max 1640px. Gradienty i ucinanie (overflow-hidden) dzieją się tutaj */}
      <div className="relative w-full max-w-[1640px] overflow-hidden flex items-center">
        
        {/* Lewy gradient - teraz startuje na krawędzi 1640px */}
        <div className={`absolute left-0 top-0 bottom-0 w-24 md:w-56 bg-gradient-to-r ${jasny ? odJasne : 'from-black'} to-transparent z-10 pointer-events-none`} />

        {/* Prawy gradient - teraz startuje na krawędzi 1640px */}
        <div className={`absolute right-0 top-0 bottom-0 w-24 md:w-56 bg-gradient-to-l ${jasny ? odJasne : 'from-black'} to-transparent z-10 pointer-events-none`} />

        {/* Kontener z animacją */}
        <div className="flex animate-marquee items-center w-max">
          {logos.map((logo, index) => (
            <div key={index} className={`flex-shrink-0 ${ciasny ? "px-5" : "px-8"} md:px-16 flex items-center justify-center`}>
              <Image
                src={logo.adres}
                alt={`Logo ${logo.nazwa}`}
                width={logo.szerokosc}
                height={logo.wysokosc}
                sizes={`${Math.ceil((logo.szerokosc / logo.wysokosc) * 45)}px`}
                className={`${logo.karuzela ?? ''} ${logo.wysokie ? 'max-h-[55px] md:max-h-[70px]' : 'max-h-[35px] md:max-h-[45px]'} w-auto ${jasny ? 'grayscale invert opacity-60 hover:opacity-90' : 'grayscale opacity-70 hover:opacity-100'} transition-opacity duration-300`}
              />
            </div>
          ))}
        </div>
      </div>
      
    </section>
  );
}