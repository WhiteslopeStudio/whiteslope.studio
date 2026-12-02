'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Phone, Play } from 'lucide-react';
import { useWidocznosc } from './Reviews';

const ID_FILMU = '_4TJyWuqkUk';
const TYTUL_FILMU = 'Sekrety stron internetowych - pozyskuj klientów w 2 minuty!';

// Etapy współpracy przy tworzeniu strony - na podstawie filmu o tym, jak pracujemy.
const ETAPY = [
  {
    tytul: 'Poznajemy Twoją markę',
    opis: 'Zaczynamy od rozmowy o firmie, grupie docelowej i ofercie. Dzięki temu strona jest nie tylko estetyczna, ale realnie wspiera sprzedaż.',
  },
  {
    tytul: 'Treści i struktura',
    opis: 'Ustalamy ofertę, przewagi i efekty dla klienta oraz układ strony: start, o nas, oferta i kontakt. Łatwiej się po niej poruszać, a SEO działa od pierwszego dnia.',
  },
  {
    tytul: 'Materiały wizualne',
    opis: 'Zdjęcia, grafiki i filmy budują zaufanie i zatrzymują uwagę. Jeśli ich nie masz, pomożemy je zaplanować i przygotować.',
  },
  {
    tytul: 'Projekt i pozycjonowanie',
    opis: 'Wdrażamy SEO już na etapie projektu: dbamy o strukturę nagłówków, logiczne podstrony, szybkość działania i treści dopasowane do intencji użytkowników.',
  },
  {
    tytul: 'Wdrożenie',
    opis: 'Pomagamy w wyborze domeny i hostingu oraz uruchamiamy stronę, tak żeby od startu była gotowa do pozyskiwania klientów.',
  },
  {
    tytul: 'Rozwój po starcie',
    opis: 'Wspieramy Cię dalej: komunikacja marki, teksty sprzedażowe, produkcja zdjęć i wideo oraz grafika dopasowana do identyfikacji.',
  },
];

// Pojedynczy etap: wielki numer w kolorze marki i opis, wjeżdżające przy przewijaniu
function Etap({ numer, tytul, opis }: { numer: number; tytul: string; opis: string }) {
  const { ref, widoczny } = useWidocznosc<HTMLDivElement>(0.35);

  return (
    <div
      ref={ref}
      className="grid grid-cols-[110px_minmax(0,1fr)] items-start gap-6 border-t border-white/10 py-9"
      style={{
        opacity: widoczny ? 1 : 0,
        transform: widoczny ? 'translateY(0)' : 'translateY(28px)',
        transition: 'opacity 0.7s ease-out, transform 0.7s cubic-bezier(0.22,1,0.36,1)',
      }}
    >
      <span
        aria-hidden="true"
        className="text-[72px] font-black leading-[0.9] tracking-tighter"
        style={{
          backgroundImage: 'linear-gradient(180deg, #3561ff 0%, rgba(53,97,255,0.15) 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          WebkitTextFillColor: 'transparent',
        }}
      >
        {String(numer).padStart(2, '0')}
      </span>
      <div>
        <h3 className="hero-mobile-h1 mb-2 text-[24px] leading-tight tracking-tight text-white">{tytul}</h3>
        <p className="max-w-[640px] text-[16px] leading-relaxed text-white/65">{opis}</p>
      </div>
    </div>
  );
}

// Duży film o współpracy: miniatura z przyciskiem odtwarzania, film ładuje się dopiero po kliknięciu
function FilmOWspolpracy() {
  const [odtwarzany, ustawOdtwarzany] = useState(false);

  return (
    <div className="mb-20">
      <h2 className="hero-mobile-h1 mb-6 text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-white">
        {TYTUL_FILMU}
      </h2>
    <div className="relative aspect-video w-full overflow-hidden rounded-[6px] bg-zinc-900 ring-1 ring-white/10">
      {odtwarzany ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube.com/embed/${ID_FILMU}?rel=0&autoplay=1`}
          title={TYTUL_FILMU}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => ustawOdtwarzany(true)}
          aria-label="Odtwórz film o współpracy"
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          <Image
            src={`https://img.youtube.com/vi/${ID_FILMU}/maxresdefault.jpg`}
            alt={`Miniatura filmu: ${TYTUL_FILMU}`}
            fill
            sizes="(min-width: 1640px) 1540px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/40">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform duration-300 group-hover:scale-105">
              <Play className="ml-1 h-7 w-7 fill-zinc-950 text-zinc-950" />
            </span>
          </div>
        </button>
      )}
    </div>
    </div>
  );
}

// Sekcja "Jak wygląda współpraca": po lewej przyklejony nagłówek z przyciskiem,
// po prawej lista etapów.
export default function ProcesWspolpracy() {
  return (
    <section className="relative w-full bg-black py-24">
      <div className="mx-auto w-full max-w-[1640px] px-12">
        <FilmOWspolpracy />
      </div>
      <div className="mx-auto grid w-full max-w-[1640px] grid-cols-[minmax(0,4fr)_minmax(0,7fr)] gap-16 px-12">
        <div className="relative">
          <div className="sticky top-32">
            <p className="mb-3 text-[18px] font-medium text-white/60">Od pierwszej rozmowy do startu</p>
            <h2 className="hero-mobile-h1 mb-6 max-w-[460px] text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-white text-balance">
              Jak wygląda współpraca przy tworzeniu strony internetowej
            </h2>
            <p className="mb-8 max-w-[440px] text-[17px] leading-relaxed text-white/65">
              Prowadzimy Cię przez cały proces: od strategii i treści, przez projekt i SEO, po wdrożenie i rozwój.
            </p>
            <Link
              href="/contact"
              prefetch={false}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-[15px] font-medium text-zinc-950 transition-transform hover:scale-[1.03] active:scale-95"
            >
              <Phone className="h-4 w-4" />
              Umów rozmowę
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div>
          <div className="border-b border-white/10">
          {ETAPY.map((etap, indeks) => (
            <Etap key={etap.tytul} numer={indeks + 1} tytul={etap.tytul} opis={etap.opis} />
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}
