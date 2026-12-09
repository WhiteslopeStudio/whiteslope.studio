'use client';

import { LISTA_LOG_KLIENTOW } from '@/wspolne/dane/logaKlientow';
import { useState } from 'react';
import { LinkJezykowy } from '@/wspolne/i18n/LinkJezykowy';
import Image from 'next/image';
import {
  ArrowRight,
  Check,
  Globe,
  LayoutDashboard,
  Megaphone,
  MessageSquare,
  Search,
  Video,
  Workflow,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { useTresciHero } from './tresci';

type ServiceOption = {
  id: keyof ReturnType<typeof useTresciHero>['wybor']['uslugi'];
  ikona: LucideIcon;
};

const SERVICE_OPTIONS: ServiceOption[] = [
  { id: 'strony', ikona: Globe },
  { id: 'saas', ikona: LayoutDashboard },
  { id: 'poprawki', ikona: Wrench },
  { id: 'seo', ikona: Search },
  { id: 'automatyzacja', ikona: Workflow },
  { id: 'chatbot', ikona: MessageSquare },
  { id: 'marketing', ikona: Megaphone },
  { id: 'ugc', ikona: Video },
];

// Wizytówka Google Whiteslope Studio
const LINK_WIZYTOWKA_GOOGLE = 'https://maps.app.goo.gl/ijbMhGdJGPKJ2xMZA';

// Kolorowe logo Google jako czysty SVG (brak takiej ikony w lucide-react)
const IkonaGoogle = () => (
  <svg viewBox="0 0 48 48" className="w-4 h-4 shrink-0" aria-hidden>
    <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
    <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
    <path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z" />
    <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
  </svg>
);

// Wspólny blok wyboru usług (nagłówek, siatka opcji, CTA) - używany i na mobile, i na desktopie.
// Wariant desktopowy ma szerszą siatkę (4 kolumny) i większy nagłówek.
// Wspólna logika wyboru usług (zaznaczenia i link CTA) dla wariantu mobilnego i desktopowego
const useWyborUslug = () => {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleService = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Uwaga: /contact obecnie nie czyta parametru "service" z URL (logika prefillu
  // jest tam zakomentowana w kodzie) - link działa i prowadzi na kontakt, ale
  // wybór na razie nie wypełnia automatycznie formularza. Do dopięcia osobno.
  const ctaHref =
    selected.length > 0 ? `/contact?service=${selected.join(',')}` : '/contact';

  return { selected, toggleService, ctaHref };
};

// Wariant desktopowy: po lewej nagłówek z opisem i przyciskiem, po prawej duże, wyraźne kafle
// z ikonami. Zaznaczone kafle są niebieskie, a przycisk pokazuje liczbę wybranych usług.
const WyborUslugDesktop = () => {
  const tresci = useTresciHero();
  const { selected, toggleService, ctaHref } = useWyborUslug();

  return (
    <div className="grid grid-cols-[360px_1fr] items-center gap-16">
      <div>
        <h2 className="hero-mobile-h1 mb-4 text-[clamp(28px,2.6vw,40px)] leading-[1.25] tracking-tight text-white">
          {tresci.wybor.pytanie}{' '}
          <span className="text-white underline decoration-[#0070ff] decoration-[2px] underline-offset-[3px] [text-decoration-skip-ink:none]">
            {tresci.wybor.pytanieWyroznione}
          </span>
        </h2>
        <p className="mb-7 text-[16px] leading-relaxed text-white/70">
          {tresci.wybor.instrukcja}{' '}
          <strong className="font-semibold text-white">{tresci.wybor.termin}</strong>.
        </p>
        <LinkJezykowy
          href={ctaHref}
          prefetch={false}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-[15px] font-medium text-black transition-transform active:scale-95 whitespace-nowrap"
        >
          {tresci.wybor.zamow}{selected.length > 0 ? ` (${selected.length})` : ''}
          <ArrowRight className="h-4 w-4" />
        </LinkJezykowy>
      </div>

      {/* Siatka bez odstępów: niskie kafle stykają się ze sobą, a między nimi biegną cienkie linie; zaokrąglone są tylko rogi całej tabelki */}
      <div className="grid grid-cols-4 overflow-hidden rounded-[6px] border border-white/20">
        {SERVICE_OPTIONS.map((option, index) => {
          const isActive = selected.includes(option.id);
          const ostatniWKolumnie = index % 4 === 3;
          const ostatniWWierszu = index >= SERVICE_OPTIONS.length - 4;
          const Ikona = option.ikona;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => toggleService(option.id)}
              aria-pressed={isActive}
              className={`relative flex h-[116px] cursor-pointer flex-col justify-between border-white/20 p-4 text-left transition-colors duration-300 ${ostatniWKolumnie ? '' : 'border-r'} ${ostatniWWierszu ? '' : 'border-b'} ${
                isActive
                  ? 'bg-[#0070ff] text-white'
                  : `bg-white/[0.08] text-white/80 hover:bg-white/20 hover:text-white`
              }`}
            >
              <Ikona className={`h-6 w-6 ${isActive ? 'text-white' : 'text-white/70'}`} strokeWidth={1.75} />
              <span className="text-[15px] font-medium leading-snug">{tresci.wybor.uslugi[option.id]}</span>
              <span
                className={`absolute right-3.5 top-3.5 flex h-[20px] w-[20px] items-center justify-center rounded-full border transition-colors duration-300 ${
                  isActive ? 'border-white bg-white' : 'border-white/30 bg-transparent'
                }`}
              >
                {isActive && <Check className="h-3.5 w-3.5 text-[#0070ff]" strokeWidth={3} />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export const WyborUslug = ({ desktop = false }: { desktop?: boolean }) => {
  const tresci = useTresciHero();
  const { selected, toggleService, ctaHref } = useWyborUslug();

  if (desktop) return <WyborUslugDesktop />;

  return (
    <>
      <h2
        className={`hero-mobile-h1 mb-6 leading-[1.25] text-white tracking-tight text-left ${
          desktop ? 'text-[clamp(28px,2.6vw,40px)] mb-8' : 'text-[clamp(23px,6.1vw,28px)]'
        }`}
      >
        {tresci.wybor.pytanie}{' '}
        <span className="text-white underline decoration-[#0070ff] decoration-[2px] underline-offset-[3px] [text-decoration-skip-ink:none]">
          {tresci.wybor.pytanieWyroznione}
        </span>
      </h2>

      <div className={`grid border-t border-x border-white/10 mb-8 ${desktop ? 'grid-cols-4' : 'grid-cols-2'}`}>
        {SERVICE_OPTIONS.map((option, index) => {
          const isActive = selected.includes(option.id);
          const kolumny = desktop ? 4 : 2;
          const isLastInRow = index % kolumny === kolumny - 1;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => toggleService(option.id)}
              aria-pressed={isActive}
              className={`flex cursor-pointer items-center gap-2.5 px-3 text-left border-b border-white/10 transition-colors duration-300 ${
                desktop ? 'py-5' : 'py-4'
              } ${isLastInRow ? '' : 'border-r border-white/10'} ${
                isActive
                  ? 'bg-[#0070ff]/10 text-white'
                  : `bg-transparent text-white/60 ${desktop ? 'hover:bg-white/15 hover:text-white' : ''}`
              }`}
            >
              <span
                className={`shrink-0 flex items-center justify-center w-[17px] h-[17px] rounded-[4px] border transition-colors duration-300 ${
                  isActive ? 'bg-[#0070ff] border-[#0070ff]' : 'bg-transparent border-white/25'
                }`}
              >
                {isActive && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
              </span>
              <span className={`font-medium leading-snug ${desktop ? 'text-[14px]' : 'text-[13px]'}`}>
                {tresci.wybor.uslugi[option.id]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex justify-center">
        <LinkJezykowy
          href={ctaHref}
          prefetch={false}
          className="inline-flex cursor-pointer items-center justify-center gap-2 px-6 py-2.5 bg-white text-black font-normal rounded-full text-sm active:scale-95 transition-transform whitespace-nowrap"
        >
          {tresci.wybor.zacznijmy}{selected.length > 0 ? ` (${selected.length})` : ''}
          <ArrowRight className="w-4 h-4" />
        </LinkJezykowy>
      </div>
    </>
  );
};

// Sekcja desktopowa: ten sam wybór usług co na mobile, na jaśniejszym, szarym tle
export const UslugiDesktop = () => (
  <section className="w-full bg-[#141414] py-20">
    <div className="mx-auto w-full max-w-[1640px] px-12">
      <WyborUslug desktop />
    </div>
  </section>
);

export const HeroServiceWidget = () => {
  const tresci = useTresciHero();
  return (
    // Brak kontenera/karty - blok leży bezpośrednio na czarnym tle sekcji Hero
    <div className="relative z-10 w-full bg-black px-6 pt-12 pb-12">
      <div className="w-full max-w-[420px] mx-auto">
        {/* Pas logotypów - siatka 2 na wiersz. Każde logo dostaje własny box o stałej
            wysokości, a samo zdjęcie jest wpisywane w niego przez object-contain, więc
            oryginalne proporcje są zawsze zachowane (żadnego ściskania). */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 items-center">
          {LISTA_LOG_KLIENTOW.map((logo) => (
            // Przy nieparzystej liczbie logotypów ostatnie zajmuje całą szerokość, żeby nie wisiało samo z lewej
            <div key={logo.nazwa} className="relative w-full h-[46px] last:odd:col-span-2">
              <Image
                src={logo.adres}
                alt={`Logo ${logo.nazwa}`}
                fill
                sizes="170px"
                className={`object-contain grayscale ${logo.siatka}`}
              />
            </div>
          ))}
        </div>

        {/* Wizytówka Google - pod pasem logotypów */}
        <div className="mt-10 flex justify-center">
          <a
            href={LINK_WIZYTOWKA_GOOGLE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-zinc-950 text-[13px] font-medium active:scale-95 transition-transform"
          >
            <IkonaGoogle />
            {tresci.wybor.opinie}
          </a>
        </div>
      </div>
    </div>
  );
};

export default HeroServiceWidget;
