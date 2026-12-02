'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import NumerSekcji from '@/components/ui/NumerSekcji';

// Usługi z krótkim opisem: kliknięcie w pigułkę podmienia akapit pod spodem
const USLUGI_AUTOMATYZACJI = [
  {
    id: 'support',
    nazwa: 'Chat pomocy technicznej 24/7',
    opis: 'Chatbot odpowiada klientom o każdej porze, opierając się na wiedzy o Twojej firmie. Gdy sprawa jest trudniejsza, przekazuje ją człowiekowi, razem z całą dotychczasową rozmową.',
  },
  {
    id: 'rezerwacje',
    nazwa: 'Chatboty do rezerwacji',
    opis: 'Klienci umawiają wizyty i terminy w rozmowie, bez dzwonienia i bez ręcznego pilnowania kalendarza. Potwierdzenia i przypomnienia wysyłają się same.',
  },
  {
    id: 'dokumenty',
    nazwa: 'Obieg dokumentów',
    opis: 'Automatyzujemy przygotowywanie, wysyłanie i archiwizowanie dokumentów, żeby nikt nie musiał ich przepisywać ani szukać po skrzynkach.',
  },
  {
    id: 'leady',
    nazwa: 'Zarządzanie leadami',
    opis: 'Zapytania z formularzy, czatu i mediów społecznościowych trafiają w jedno miejsce, są porządkowane i nie giną. Wiesz, kto czeka na odpowiedź i od kiedy.',
  },
  {
    id: 'api',
    nazwa: 'Integracje systemów (API)',
    opis: 'Łączymy narzędzia, z których już korzystasz, tak żeby dane przepływały między nimi same, zamiast być kopiowane z jednego programu do drugiego.',
  },
];

const ZNACZNIKI = ['Chatboty', 'Automatyzacje', 'Integracje'];

// Desktopowa sekcja "Automatyzacja procesów i aktywacja AI" w stylu mobile: czarne tło, u góry
// logo działu i znaczniki, nagłówek, opis, pigułki z usługami (każda z własnym opisem), pigułki
// z przejściem do cennika i wyceny, a po lewej duża grafika z chatbotem przy dolnej krawędzi.
export default function ServicesShowcase() {
  const [aktywna, setAktywna] = useState(USLUGI_AUTOMATYZACJI[0].id);
  const usluga = USLUGI_AUTOMATYZACJI.find((u) => u.id === aktywna) ?? USLUGI_AUTOMATYZACJI[0];

  return (
    <section id="automation" className="relative w-full overflow-hidden bg-black">
      <NumerSekcji numer={2} kolorGora="rgba(53,97,255,0.2)" pozycja="right-10 top-[-30px]" />
      <div className="relative z-10 mx-auto grid min-h-[clamp(560px,40vw,900px)] w-full max-w-[2200px] grid-cols-[minmax(0,9fr)_minmax(0,11fr)] gap-10 px-12">
        {/* Grafika z chatbotem po lewej: dotyka dołu sekcji, jest duża (box szerszy od kolumny, bo
            plik ma po bokach przezroczyste marginesy), z subtelną fioletową poświatą zamiast cienia */}
        <div className="pointer-events-none relative w-full">
          <div className="absolute bottom-0 left-[-25%] right-[-25%] top-[-18%]">
            <Image
              src="/_resources/Automations/chatbotPicture.png"
              alt="Interaktywne demo chatbota AI"
              fill
              sizes="(min-width: 1640px) 1200px, 85vw"
              className="object-contain object-bottom drop-shadow-[0_0_48px_rgba(147,51,234,0.35)]"
            />
          </div>
        </div>

        <div className="flex flex-col justify-center pb-14 pt-14">
          <div className="mb-10 flex max-w-[640px] items-center justify-between gap-6">
            <Image
              src="/_resources/logos/whiteslopeStudioLogoFioletowy_dzialAUTOMATION_AI.webp"
              width={916}
              height={215}
              sizes="260px"
              className="h-[40px] w-auto object-contain"
              alt="Whiteslope Studio Automation & AI"
            />
            <div className="flex items-center gap-2">
              {ZNACZNIKI.map((znacznik) => (
                <span
                  key={znacznik}
                  className="rounded-full bg-purple-400/15 px-4 py-1.5 text-[14px] font-medium text-purple-200"
                >
                  {znacznik}
                </span>
              ))}
            </div>
          </div>

          <h2 className="hero-mobile-h1 mb-4 max-w-[820px] text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-white text-balance">
            Automatyzacja procesów i aktywacja&nbsp;AI
          </h2>

          <p className="mb-10 max-w-[720px] text-[18px] font-medium leading-relaxed text-gray-300 text-balance">
            Budujemy rozwiązania, które łączą kod z inteligencją AI. Eliminują nudę i powtarzalne błędy
            z Twojej codzienności.
          </p>

          <div className="mt-0">
            <div className="max-w-[560px]">
              <div className="mb-5 flex flex-wrap gap-2" role="tablist" aria-label="Usługi">
                {USLUGI_AUTOMATYZACJI.map((u) => {
                  const czyAktywna = u.id === aktywna;
                  return (
                    <button
                      key={u.id}
                      type="button"
                      role="tab"
                      aria-selected={czyAktywna}
                      onClick={() => setAktywna(u.id)}
                      className={`cursor-pointer rounded-full px-4 py-2 text-[14px] font-medium transition-colors duration-300 ${
                        czyAktywna
                          ? 'bg-white text-black'
                          : 'bg-white/10 text-gray-300 hover:bg-white/20'
                      }`}
                    >
                      {u.nazwa}
                    </button>
                  );
                })}
              </div>

              <p className="mb-8 min-h-[112px] text-[16px] leading-relaxed text-gray-400">{usluga.opis}</p>
            </div>

            {/* Te same pigułki co na mobile: główna niebieska i druga z obrysem */}
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/pricing/ai-integration/chatbot"
                prefetch={false}
                className="flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-[#3561ff] px-7 py-3 text-[15px] font-medium text-white transition-transform active:scale-95"
              >
                Dowiedz się więcej
              </Link>
              <Link
                href="/contact"
                prefetch={false}
                className="flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-[#3561ff] px-7 py-3 text-[15px] font-medium text-[#3561ff] transition-transform active:scale-95"
              >
                Wycena
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
