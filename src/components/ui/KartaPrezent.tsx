'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

// Karta akcji "bezpłatna wizualizacja": białe okienko z czarnym tekstem,
// całe klikalne. W prawym górnym rogu kwadratowy przycisk ze strzałką w górę i w prawo.
export default function KartaPrezent() {
  return (
    <Link
      href="/darmowy-projekt"
      prefetch={false}
      aria-label="Odbierz darmową wizualizację strony"
      className="group relative block cursor-pointer rounded-[6px] bg-white p-5 shadow-[0_8px_24px_rgba(0,0,0,0.30)] transition-transform duration-300 ease-out hover:-translate-y-0.5"
    >
      {/* Kwadratowy przycisk w prawym górnym rogu */}
      <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center overflow-hidden rounded-[6px] bg-black text-white transition-colors duration-300 group-hover:bg-zinc-800">
        <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>

      <p className="pr-14 text-[16px] font-semibold leading-snug text-black">
        Odbierz darmową wizualizację strony
      </p>
      <p className="mt-2 text-[13px] leading-relaxed text-zinc-600">
        Zobacz projekt swojej strony, zanim zdecydujesz o zakupie. Zostaw kontakt, skontaktujemy się z Tobą i przygotujemy darmową wizualizację Twojej strony.
      </p>
    </Link>
  );
}
